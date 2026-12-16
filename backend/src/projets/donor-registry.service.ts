import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateRegistryEntryInput {
  entityId: string;
  receivedAt: string;
  donorName: string;
  donorType: 'PP' | 'PM';
  registrationNumber?: string;
  domicile?: string;
  country?: string;
  email?: string;
  nature: 'NUMERAIRE' | 'NATURE' | 'PRESTATION' | 'SUBVENTION_PUBLIQUE';
  natureDetail?: string;
  liberationMode?: string;
  originalCurrency?: string;
  originalAmount?: number;
  valorizationXof: number;
  allocation: 'LIBRES' | 'AFFECTE';
  projectId?: string;
  conventionRef?: string;
  accountingPieceRef?: string;
  pvReference?: string;
  notarialActRef?: string;
  acceptancePvRef?: string;
  signatureName?: string;
  isPublicCollection?: boolean;
  isLegacy?: boolean;
}

const GRANT_CATEGORIES = ['MULTILATERAL', 'BILATERAL', 'ETAT', 'ONG', 'FONDATION', 'PRIVE', 'AUTRE'];

@Injectable()
export class DonorRegistryService {
  constructor(private readonly prisma: PrismaService) {}

  async createEntry(tenantId: string, userId: string, input: CreateRegistryEntryInput) {
    if (input.valorizationXof <= 0) throw new BadRequestException('Valorisation en FCFA invalide');
    if (input.donorType === 'PP' && !input.domicile) {
      throw new BadRequestException('Personne physique : le domicile est obligatoire');
    }
    if (input.donorType === 'PM' && !input.registrationNumber) {
      throw new BadRequestException('Personne morale : le N° immatriculation / NIF est obligatoire');
    }
    if (input.isPublicCollection && !input.pvReference) {
      throw new BadRequestException('Collecte publique / quête : la référence du PV de comptage est obligatoire');
    }
    if (input.isLegacy && (!input.notarialActRef || !input.acceptancePvRef)) {
      throw new BadRequestException('Legs ou donation : la référence de l\'acte notarié et du PV d\'acceptation du CA sont obligatoires');
    }
    if (input.nature === 'SUBVENTION_PUBLIQUE' && !input.conventionRef) {
      throw new BadRequestException('Subvention publique : la référence de la convention est obligatoire (à distinguer des dons)');
    }
    const projectId = input.allocation === 'AFFECTE' ? input.projectId : undefined;
    if (input.allocation === 'AFFECTE' && !projectId) {
      throw new BadRequestException('Don affecté : le projet dédié est obligatoire');
    }
    if (projectId) {
      const project = await this.prisma.project.findFirst({ where: { tenantId, id: projectId, entityId: input.entityId } });
      if (!project) throw new NotFoundException('Projet introuvable');
    }
    const last = await this.prisma.donorRegistryEntry.findFirst({
      where: { tenantId, entityId: input.entityId },
      orderBy: { ordinal: 'desc' },
      select: { ordinal: true },
    });
    return this.prisma.donorRegistryEntry.create({
      data: {
        tenantId,
        entityId: input.entityId,
        ordinal: (last?.ordinal ?? 0) + 1,
        receivedAt: new Date(input.receivedAt),
        donorName: input.donorName,
        donorType: input.donorType,
        registrationNumber: input.registrationNumber,
        domicile: input.domicile,
        country: input.country,
        email: input.email,
        nature: input.nature,
        natureDetail: input.natureDetail,
        liberationMode: input.liberationMode,
        originalCurrency: input.originalCurrency,
        originalAmount: input.originalAmount,
        valorizationXof: input.valorizationXof,
        allocation: input.allocation,
        projectId: projectId ?? null,
        conventionRef: input.conventionRef,
        accountingPieceRef: input.accountingPieceRef,
        pvReference: input.pvReference,
        notarialActRef: input.notarialActRef,
        acceptancePvRef: input.acceptancePvRef,
        signatureName: input.signatureName,
        createdByUserId: userId,
      },
    });
  }

  async listEntries(tenantId: string, entityId: string, fiscalYearId?: string) {
    const dateFilter = await this.dateFilter(tenantId, entityId, fiscalYearId);
    return this.prisma.donorRegistryEntry.findMany({
      where: { tenantId, entityId, ...(dateFilter ? { receivedAt: dateFilter } : {}) },
      orderBy: { ordinal: 'asc' },
    });
  }

  async summary(tenantId: string, entityId: string, fiscalYearId?: string) {
    const entries = await this.listEntries(tenantId, entityId, fiscalYearId);
    const byNature = new Map<string, number>();
    const byAllocation = new Map<string, number>();
    let total = 0;
    for (const e of entries) {
      const v = Number(e.valorizationXof);
      byNature.set(e.nature, (byNature.get(e.nature) ?? 0) + v);
      byAllocation.set(e.allocation, (byAllocation.get(e.allocation) ?? 0) + v);
      total += v;
    }
    const totalRounded = this.round2(total);
    return {
      count: entries.length,
      totalValorisation: totalRounded,
      byNature: [...byNature.entries()].map(([nature, montant]) => ({ nature, montant: this.round2(montant) })),
      byAllocation: [...byAllocation.entries()].map(([allocation, montant]) => ({ allocation, montant: this.round2(montant) })),
    };
  }

  async exportCsv(tenantId: string, entityId: string, fiscalYearId?: string) {
    const entity = await this.prisma.entity.findFirst({ where: { tenantId, id: entityId } });
    if (!entity) throw new NotFoundException('Entité introuvable');
    const entries = await this.listEntries(tenantId, entityId, fiscalYearId);
    const projectIds = [...new Set(entries.map((e) => e.projectId).filter((v): v is string => !!v))];
    const projects = projectIds.length
      ? await this.prisma.project.findMany({ where: { tenantId, id: { in: projectIds } }, select: { id: true, code: true } })
      : [];
    const projectCodeById = new Map(projects.map((p) => [p.id, p.code]));
    const q = (v: unknown) => {
      const s = v === null || v === undefined ? '' : String(v);
      return `"${s.replace(/"/g, '""')}"`;
    };
    const lines: string[] = [];
    lines.push(q(`Registre des donateurs — ${entity.name}`));
    lines.push(q('NINEA :') + ';' + q(entity.ninea ?? ''));
    lines.push(q('Exercice :') + ';' + q(fiscalYearId ?? 'tout historique'));
    lines.push(q('Adresse :') + ';' + q([entity.address, entity.city, entity.country].filter(Boolean).join(', ')));
    lines.push(q('Cote / Paraphe Folio : __________'));
    lines.push('');
    const headers = [
      "N° d'ordre",
      'Date de réception',
      'Donateur (Nom & Prénoms ou Dénomination)',
      'Type (PP/PM)',
      'N° Immat./NIF',
      'Domicile/Siège & Pays',
      'Adresse e-mail',
      'Nature (Numéraire/Nature/Prestation)',
      'Mode de libération',
      "Devise & Montant d'origine",
      'Valorisation en FCFA (XOF)',
      'Affectation (Fonds libres/Projet dédié)',
      'Réf. Convention & Pièce comptable',
      'Signature du représentant légal',
    ];
    lines.push(headers.map(q).join(';'));
    let total = 0;
    for (const e of entries) {
      total += Number(e.valorizationXof);
      lines.push(
        [
          e.ordinal,
          e.receivedAt.toISOString().slice(0, 10),
          e.donorName,
          e.donorType,
          e.registrationNumber ?? '',
          [e.domicile, e.country].filter(Boolean).join(', '),
          e.email ?? '',
          e.natureDetail ? `${e.nature} (${e.natureDetail})` : e.nature,
          e.liberationMode ?? '',
          e.originalCurrency ? `${e.originalCurrency} ${e.originalAmount ?? ''}` : '',
          Number(e.valorizationXof).toFixed(2),
          e.allocation === 'AFFECTE' ? `Projet dédié : ${projectCodeById.get(e.projectId ?? '') ?? e.projectId ?? ''}` : 'Fonds libres',
          [e.conventionRef, e.accountingPieceRef].filter(Boolean).join(' / '),
          e.signatureName ?? '',
        ]
          .map(q)
          .join(';'),
      );
    }
    lines.push([q('TOTAL'), '', '', '', '', '', '', '', '', '', q(total.toFixed(2)), '', '', ''].join(';'));
    lines.push('');
    lines.push(q('NB : les dons en nature sont valorisés à la valeur vénale ; un rapprochement annuel est effectué avec les comptes.'));
    return '\uFEFF' + lines.join('\r\n') + '\r\n';
  }

  private async dateFilter(tenantId: string, entityId: string, fiscalYearId?: string) {
    if (!fiscalYearId) return null;
    const fy = await this.prisma.fiscalYear.findFirst({ where: { tenantId, id: fiscalYearId, entityId } });
    if (!fy) throw new NotFoundException('Exercice introuvable');
    return { gte: fy.startDate, lte: fy.endDate };
  }

  private round2(value: number): number {
    return Math.round(value * 100) / 100;
  }
}

export { GRANT_CATEGORIES };
