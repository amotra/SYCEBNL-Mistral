import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface AnnexeLine {
  code: string;
  label: string;
  brut: number;
  amortissements: number;
  net: number;
}

@Injectable()
export class AnnexesService {
  constructor(private readonly prisma: PrismaService) {}

  async annexes(tenantId: string, entityId: string, fiscalYearId: string) {
    const fiscalYear = await this.getFiscalYear(tenantId, fiscalYearId, entityId);
    const entity = await this.prisma.entity.findFirst({ where: { tenantId, id: entityId } });
    if (!entity) throw new NotFoundException('Entité introuvable');

    const [immobilisations, amortissementsExercice, creancesDettes, fondsDedies, tresorerie, masseSalariale, donsRecus] =
      await Promise.all([
        this.annexeImmobilisations(tenantId, entityId, fiscalYearId),
        this.annexeAmortissementsExercice(tenantId, entityId, fiscalYearId),
        this.annexeCreancesDettes(tenantId, fiscalYearId),
        this.annexeFondsDedies(tenantId, entityId, fiscalYearId),
        this.annexeTresorerie(tenantId, fiscalYearId),
        this.annexeMasseSalariale(tenantId, entityId, fiscalYear),
        this.annexeDonsRecus(tenantId, entityId, fiscalYear),
      ]);

    return {
      entity: { id: entity.id, name: entity.name, type: entity.type, system: entity.system, ninea: entity.ninea, address: entity.address, country: entity.country },
      fiscalYear: { id: fiscalYear.id, code: fiscalYear.code, startDate: fiscalYear.startDate.toISOString().slice(0, 10), endDate: fiscalYear.endDate.toISOString().slice(0, 10) },
      immobilisations,
      amortissementsExercice,
      creancesDettes,
      fondsDedies,
      tresorerie,
      masseSalariale,
      donsRecus,
    };
  }

  async annexesSmt(tenantId: string, entityId: string, fiscalYearId: string) {
    const fiscalYear = await this.getFiscalYear(tenantId, fiscalYearId, entityId);
    const entity = await this.prisma.entity.findFirst({ where: { tenantId, id: entityId } });
    if (!entity) throw new NotFoundException('Entité introuvable');

    const lines = await this.balances(tenantId, fiscalYearId);
    const tresorerieLines = lines.filter((l) => ['52', '57', '58'].includes(l.code.slice(0, 2)));
    const creances = lines.filter((l) => l.code.startsWith('41'));
    const dettes = lines.filter((l) => l.code.startsWith('40'));
    const fonds = lines.filter((l) => ['10', '13', '16', '46'].includes(l.code.slice(0, 2)));

    const mouvements = await this.prisma.entry.findMany({
      where: {
        tenantId,
        entityId,
        fiscalYearId,
        status: 'VALIDATED',
        lines: { some: { account: { code: { in: ['521', '571', '5211', '5711'] } } } },
      },
      include: {
        lines: { include: { account: { select: { code: true, label: true } } } },
      },
      orderBy: { entryDate: 'asc' },
    });

    const livreTresorerie = mouvements.map((e) => {
      const cashLines = e.lines.filter((l) => ['521', '571', '5211', '5711'].includes(l.account.code));
      const entrees = cashLines.reduce((s, l) => s + Number(l.debit) - Number(l.credit), 0);
      const sorties = cashLines.reduce((s, l) => s + Number(l.credit) - Number(l.debit), 0);
      return {
        date: e.entryDate.toISOString().slice(0, 10),
        piece: e.pieceNumber ?? null,
        description: e.description,
        entree: this.round2(Math.max(entrees, 0)),
        sortie: this.round2(Math.max(sorties, 0)),
      };
    });

    return {
      entity: { id: entity.id, name: entity.name, type: entity.type, ninea: entity.ninea, address: entity.address, country: entity.country },
      fiscalYear: { id: fiscalYear.id, code: fiscalYear.code, startDate: fiscalYear.startDate.toISOString().slice(0, 10), endDate: fiscalYear.endDate.toISOString().slice(0, 10) },
      tresorerieFinExercice: this.round2(tresorerieLines.reduce((s, l) => s + l.net, 0)),
      livreTresorerie,
      creances,
      dettes,
      fonds,
    };
  }

  async rapportBailleurFormate(tenantId: string, entityId: string, donorId: string, fiscalYearId: string) {
    const fiscalYear = await this.getFiscalYear(tenantId, fiscalYearId, entityId);
    const [entity, donor] = await Promise.all([
      this.prisma.entity.findFirst({ where: { tenantId, id: entityId } }),
      this.prisma.donor.findFirst({ where: { tenantId, id: donorId, entityId } }),
    ]);
    if (!entity) throw new NotFoundException('Entité introuvable');
    if (!donor) throw new NotFoundException('Bailleur introuvable');

    const grants = await this.prisma.fundingGrant.findMany({ where: { tenantId, donorId, entityId } });

    const entries = await this.prisma.entry.findMany({
      where: { tenantId, entityId, donorId, fiscalYearId, status: 'VALIDATED' },
      include: {
        lines: { include: { account: { select: { code: true, label: true } } } },
        project: { select: { code: true, name: true } },
      },
      orderBy: { entryDate: 'asc' },
    });

    let fondsRecus = 0;
    const parNature = new Map<string, { code: string; label: string; montant: number }>();
    const parProjet = new Map<string, { code: string; name: string; montant: number }>();
    const chronologie: Array<{ date: string; piece: string | null; description: string; projet: string | null; montant: number }> = [];

    for (const entry of entries) {
      const fundLines = entry.lines.filter((l) => ['13', '16', '46'].some((p) => l.account.code.startsWith(p)));
      const fundNet = fundLines.reduce((s, l) => s + Number(l.credit) - Number(l.debit), 0);
      if (fundNet > 0) fondsRecus = this.round2(fondsRecus + fundNet);

      for (const line of entry.lines) {
        if (!line.account.code.startsWith('6')) continue;
        const montant = this.round2(Number(line.debit) - Number(line.credit));
        if (montant === 0) continue;
        const key = line.account.code.slice(0, 2);
        const existing = parNature.get(key);
        if (existing) existing.montant = this.round2(existing.montant + montant);
        else parNature.set(key, { code: key, label: line.account.label, montant });
      }

      const depenses = entry.lines
        .filter((l) => l.account.code.startsWith('6'))
        .reduce((s, l) => s + Number(l.debit) - Number(l.credit), 0);
      if (depenses > 0) {
        const pk = entry.projectId ?? 'SANS_PROJET';
        const row = parProjet.get(pk) ?? {
          code: entry.project?.code ?? '—',
          name: entry.project?.name ?? 'Dépenses non affectées',
          montant: 0,
        };
        row.montant = this.round2(row.montant + depenses);
        parProjet.set(pk, row);
      }

      chronologie.push({
        date: entry.entryDate.toISOString().slice(0, 10),
        piece: entry.pieceNumber ?? null,
        description: entry.description,
        projet: entry.project?.code ?? null,
        montant: this.round2(entry.lines.reduce((s, l) => s + Number(l.debit) - Number(l.credit), 0)),
      });
    }

    const totalEngage = this.round2(grants.reduce((s, g) => s + Number(g.totalAmount), 0));
    const totalDepense = this.round2([...parNature.values()].reduce((s, n) => s + n.montant, 0));

    return {
      entete: {
        entity: { name: entity.name, ninea: entity.ninea, address: entity.address, country: entity.country },
        bailleur: { name: donor.name, code: donor.code, kind: donor.kind },
        exercice: { code: fiscalYear.code, startDate: fiscalYear.startDate.toISOString().slice(0, 10), endDate: fiscalYear.endDate.toISOString().slice(0, 10) },
        titre: `Rapport financier — Bailleur ${donor.name} — Exercice ${fiscalYear.code}`,
      },
      conventions: grants.map((g) => ({
        grantNumber: g.grantNumber,
        category: g.category,
        currency: g.currency,
        originalAmount: g.originalAmount,
        exchangeRate: g.exchangeRate,
        totalAmount: g.totalAmount,
        received: g.receivedAmount,
        status: g.status,
      })),
      synthese: {
        totalEngage,
        fondsRecus,
        totalDepense,
        solde: this.round2(fondsRecus - totalDepense),
        tauxExecution: totalEngage > 0 ? this.round2((totalDepense / totalEngage) * 100) : null,
      },
      depensesParNature: [...parNature.values()].sort((a, b) => a.code.localeCompare(b.code)),
      depensesParProjet: [...parProjet.values()],
      chronologie,
      signatures: ['Le Représentant légal', 'Le Bailleur'],
    };
  }

  private async annexeImmobilisations(tenantId: string, entityId: string, fiscalYearId: string) {
    const assets = await this.prisma.fixedAsset.findMany({ where: { tenantId, entityId }, orderBy: { acquisitionDate: 'asc' } });
    const amort = await this.prisma.amortizationEntry.groupBy({
      by: ['assetId'],
      where: { tenantId, fiscalYearId },
      _sum: { amount: true },
    });
    const amortByAsset = new Map(amort.map((a) => [a.assetId, Number(a._sum.amount ?? 0)]));

    const byAccount = new Map<string, { code: string; brut: number; amortissements: number }>();
    const detail: Array<{ code: string; label: string; category: string; acquisitionDate: string; brut: number; amortissementsCumules: number; net: number; status: string }> = [];

    for (const asset of assets) {
      const brut = Number(asset.amount);
      const dotation = amortByAsset.get(asset.id) ?? 0;
      const amortCumules = asset.status === 'DISPOSED' ? brut - Number(asset.disposalAmount ?? 0) : dotation;
      const net = this.round2(brut - amortCumules);
      detail.push({
        code: asset.code,
        label: asset.label,
        category: asset.category,
        acquisitionDate: asset.acquisitionDate.toISOString().slice(0, 10),
        brut,
        amortissementsCumules: this.round2(amortCumules),
        net,
        status: asset.status,
      });
      const row = byAccount.get(asset.accountCode) ?? { code: asset.accountCode, brut: 0, amortissements: 0 };
      row.brut = this.round2(row.brut + brut);
      row.amortissements = this.round2(row.amortissements + amortCumules);
      byAccount.set(asset.accountCode, row);
    }

    const lines: AnnexeLine[] = [...byAccount.values()]
      .sort((a, b) => a.code.localeCompare(b.code))
      .map((r) => ({
        code: r.code,
        label: 'Immobilisations',
        brut: r.brut,
        amortissements: r.amortissements,
        net: this.round2(r.brut - r.amortissements),
      }));

    return {
      lignes: lines,
      detail,
      totaux: {
        brut: this.round2(lines.reduce((s, l) => s + l.brut, 0)),
        amortissements: this.round2(lines.reduce((s, l) => s + l.amortissements, 0)),
        net: this.round2(lines.reduce((s, l) => s + l.net, 0)),
      },
    };
  }

  private async annexeAmortissementsExercice(tenantId: string, entityId: string, fiscalYearId: string) {
    const entries = await this.prisma.amortizationEntry.findMany({
      where: { tenantId, fiscalYearId },
    });
    const assetIds = [...new Set(entries.map((e) => e.assetId))];
    const assets = assetIds.length
      ? await this.prisma.fixedAsset.findMany({
          where: { tenantId, entityId, id: { in: assetIds } },
          select: { id: true, code: true, label: true, accountCode: true },
        })
      : [];
    const assetById = new Map(assets.map((a) => [a.id, a]));
    const lignes = entries
      .filter((e) => assetById.has(e.assetId))
      .map((e) => {
        const asset = assetById.get(e.assetId)!;
        return {
          code: asset.code,
          label: asset.label,
          accountCode: asset.accountCode,
          dotation: Number(e.amount),
          entryId: e.entryId,
        };
      });
    return {
      lignes,
      total: this.round2(lignes.reduce((s, l) => s + l.dotation, 0)),
    };
  }

  private async annexeCreancesDettes(tenantId: string, fiscalYearId: string) {
    const lines = await this.balances(tenantId, fiscalYearId);
    const creances = lines.filter((l) => l.code.startsWith('41') && l.net > 0);
    const dettes = lines.filter((l) => l.code.startsWith('40') && l.net < 0);
    const personnel = lines.filter((l) => l.code.startsWith('42'));
    const etat = lines.filter((l) => ['43', '44'].includes(l.code.slice(0, 2)));
    return {
      creances,
      dettes: dettes.map((d) => ({ ...d, net: this.round2(-d.net) })),
      personnel,
      etat,
      totaux: {
        creances: this.round2(creances.reduce((s, l) => s + l.net, 0)),
        dettes: this.round2(dettes.reduce((s, l) => s - l.net, 0)),
      },
    };
  }

  private async annexeFondsDedies(tenantId: string, entityId: string, fiscalYearId: string) {
    const lines = await this.balances(tenantId, fiscalYearId);
    const comptes = lines.filter((l) => ['13', '16', '46'].includes(l.code.slice(0, 2)));

    const fundEntries = await this.prisma.entry.findMany({
      where: {
        tenantId,
        entityId,
        fiscalYearId,
        status: 'VALIDATED',
        donorId: { not: null },
        OR: [
          { lines: { some: { account: { code: { startsWith: '13' } } } } },
          { lines: { some: { account: { code: { startsWith: '16' } } } } },
          { lines: { some: { account: { code: { startsWith: '46' } } } } },
        ],
      },
      include: {
        donor: { select: { code: true, name: true } },
        lines: { include: { account: { select: { code: true } } } },
      },
    });
    const parBailleur = new Map<string, { code: string; name: string; montant: number }>();
    for (const entry of fundEntries) {
      const fundNet = entry.lines
        .filter((l) => ['13', '16', '46'].some((p) => l.account.code.startsWith(p)))
        .reduce((s, l) => s + Number(l.credit) - Number(l.debit), 0);
      if (fundNet <= 0 || !entry.donor) continue;
      const row = parBailleur.get(entry.donor.code) ?? { code: entry.donor.code, name: entry.donor.name, montant: 0 };
      row.montant = this.round2(row.montant + fundNet);
      parBailleur.set(entry.donor.code, row);
    }

    return {
      comptes,
      parBailleur: [...parBailleur.values()],
      total: this.round2(comptes.reduce((s, l) => s - l.net, 0)),
    };
  }

  private async annexeTresorerie(tenantId: string, fiscalYearId: string) {
    const lines = await this.balances(tenantId, fiscalYearId);
    const comptes = lines.filter((l) => ['50', '51', '52', '53', '55', '56', '57', '58'].includes(l.code.slice(0, 2)));
    return {
      comptes,
      total: this.round2(comptes.reduce((s, l) => s + l.net, 0)),
    };
  }

  private async annexeMasseSalariale(
    tenantId: string,
    entityId: string,
    fiscalYear: { startDate: Date; endDate: Date },
  ) {
    const periods = await this.prisma.payrollPeriod.findMany({
      where: {
        tenantId,
        entityId,
        OR: [
          { year: { gte: fiscalYear.startDate.getUTCFullYear(), lte: fiscalYear.endDate.getUTCFullYear() } },
        ],
      },
      include: { payslips: true },
    });
    const relevant = periods.filter((p) => {
      const d = new Date(Date.UTC(p.year, p.month - 1, 28));
      return d >= fiscalYear.startDate && d <= fiscalYear.endDate;
    });
    const payslips = relevant.flatMap((p) => p.payslips);
    return {
      periodes: relevant.map((p) => p.code),
      effectif: new Set(payslips.map((p) => p.employeeId)).size,
      brut: this.round2(payslips.reduce((s, p) => s + Number(p.grossSalary), 0)),
      cnssEmployee: this.round2(payslips.reduce((s, p) => s + Number(p.cnssEmployee), 0)),
      cnssEmployer: this.round2(payslips.reduce((s, p) => s + Number(p.cnssEmployer), 0)),
      its: this.round2(payslips.reduce((s, p) => s + Number(p.its), 0)),
      net: this.round2(payslips.reduce((s, p) => s + Number(p.netSalary), 0)),
      coutEmployeur: this.round2(
        payslips.reduce((s, p) => s + Number(p.grossSalary) + Number(p.cnssEmployer), 0),
      ),
    };
  }

  private async annexeDonsRecus(
    tenantId: string,
    entityId: string,
    fiscalYear: { startDate: Date; endDate: Date },
  ) {
    const entries = await this.prisma.donorRegistryEntry.findMany({
      where: { tenantId, entityId, receivedAt: { gte: fiscalYear.startDate, lte: fiscalYear.endDate } },
    });
    const byNature = new Map<string, number>();
    for (const e of entries) {
      byNature.set(e.nature, (byNature.get(e.nature) ?? 0) + Number(e.valorizationXof));
    }
    return {
      count: entries.length,
      parNature: [...byNature.entries()].map(([nature, montant]) => ({ nature, montant: this.round2(montant) })),
      total: this.round2(entries.reduce((s, e) => s + Number(e.valorizationXof), 0)),
    };
  }

  private async balances(tenantId: string, fiscalYearId: string) {
    const grouped = await this.prisma.entryLine.groupBy({
      by: ['accountId'],
      where: { tenantId, entry: { fiscalYearId, status: 'VALIDATED', isClosing: false } },
      _sum: { debit: true, credit: true },
    });
    const accounts = await this.prisma.account.findMany({
      where: { id: { in: grouped.map((g) => g.accountId) } },
      select: { id: true, code: true, label: true },
    });
    const byId = new Map(accounts.map((a) => [a.id, a]));
    return grouped
      .map((g) => {
        const account = byId.get(g.accountId)!;
        const debit = this.round2(Number(g._sum.debit ?? 0));
        const credit = this.round2(Number(g._sum.credit ?? 0));
        return { code: account.code, label: account.label, debit, credit, net: this.round2(debit - credit) };
      })
      .sort((a, b) => a.code.localeCompare(b.code));
  }

  private async getFiscalYear(tenantId: string, fiscalYearId: string, entityId: string) {
    const fiscalYear = await this.prisma.fiscalYear.findFirst({
      where: { tenantId, id: fiscalYearId, entityId },
    });
    if (!fiscalYear) throw new NotFoundException('Exercice introuvable pour cette entité');
    return fiscalYear;
  }

  private round2(value: number): number {
    return Math.round(value * 100) / 100;
  }
}
