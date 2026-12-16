import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface ReportLine {
  code: string;
  label: string;
  debit: number;
  credit: number;
  net: number;
}

export interface BilanReport {
  entityId: string;
  fiscalYear: { id: string; code: string; startDate: string; endDate: string; status: string };
  actif: { immobilisations: number; actifCirculant: number; tresorerie: number; total: number };
  passif: {
    fondsPropres: number;
    fondsAffectes: number;
    dettesFinancieres: number;
    passifCirculant: number;
    tresoreriePassif: number;
    total: number;
  };
  resultatNet: number;
  detail: {
    immobilisations: ReportLine[];
    actifCirculant: ReportLine[];
    tresorerie: ReportLine[];
    fondsPropres: ReportLine[];
    fondsAffectes: ReportLine[];
    dettesFinancieres: ReportLine[];
    passifCirculant: ReportLine[];
  };
}

export interface CompteResultatReport {
  entityId: string;
  fiscalYear: { id: string; code: string };
  revenus: ReportLine[];
  charges: ReportLine[];
  totalRevenus: number;
  totalCharges: number;
  resultatActivitesOrdinaires: number;
  produitsHao: ReportLine[];
  chargesHao: ReportLine[];
  totalProduitsHao: number;
  totalChargesHao: number;
  resultatHao: number;
  resultatNet: number;
}

@Injectable()
export class ReportingService {
  constructor(private readonly prisma: PrismaService) {}

  async bilan(tenantId: string, entityId: string, fiscalYearId: string): Promise<BilanReport> {
    const fiscalYear = await this.getFiscalYear(tenantId, fiscalYearId, entityId);
    const lines = await this.balances(tenantId, fiscalYearId);
    const pick = (prefixes: string[]) =>
      lines.filter((l) => prefixes.includes(l.code.slice(0, 2)));

    const immobilisations = this.sumNet(pick(['21', '22', '23', '24', '25', '26', '27', '20', '28', '29']));
    const actifCirculant = this.sumNet(pick(['31', '32', '33', '34', '35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48', '49']));
    const tresorerie = this.sumNet(pick(['50', '51', '52', '53', '55', '57', '58', '56']));
    const fondsPropres = -this.sumNet(pick(['10', '11', '12', '13', '14', '15']));
    const fondsAffectes = -this.sumNet(pick(['16', '17']));
    const dettesFinancieres = -this.sumNet(pick(['18', '19']));
    const passifCirculant = -this.sumNet(pick(['40', '41', '42', '43', '44', '45', '46', '47', '48', '49']));
    const tresoreriePassif = -this.sumNet(pick(['56']));
    const resultat = await this.resultatNet(tenantId, fiscalYearId);

    return {
      entityId,
      fiscalYear: {
        id: fiscalYear.id,
        code: fiscalYear.code,
        startDate: fiscalYear.startDate.toISOString().slice(0, 10),
        endDate: fiscalYear.endDate.toISOString().slice(0, 10),
        status: fiscalYear.status,
      },
      actif: {
        immobilisations: this.round2(immobilisations),
        actifCirculant: this.round2(actifCirculant),
        tresorerie: this.round2(tresorerie),
        total: this.round2(immobilisations + actifCirculant + tresorerie),
      },
      passif: {
        fondsPropres: this.round2(fondsPropres + resultat),
        fondsAffectes: this.round2(fondsAffectes),
        dettesFinancieres: this.round2(dettesFinancieres),
        passifCirculant: this.round2(passifCirculant),
        tresoreriePassif: this.round2(tresoreriePassif),
        total: this.round2(fondsPropres + resultat + fondsAffectes + dettesFinancieres + passifCirculant + tresoreriePassif),
      },
      resultatNet: resultat,
      detail: {
        immobilisations: pick(['20', '21', '22', '23', '24', '25', '26', '27', '28', '29']),
        actifCirculant: pick(['31', '32', '33', '34', '35', '36', '37', '38', '39']),
        tresorerie: pick(['50', '51', '52', '53', '55', '56', '57', '58']),
        fondsPropres: pick(['10', '11', '12', '13', '14', '15']),
        fondsAffectes: pick(['16', '17']),
        dettesFinancieres: pick(['18', '19']),
        passifCirculant: pick(['40', '41', '42', '43', '44', '45', '46', '47', '48', '49']),
      },
    };
  }

  async compteResultat(
    tenantId: string,
    entityId: string,
    fiscalYearId: string,
  ): Promise<CompteResultatReport> {
    const fiscalYear = await this.getFiscalYear(tenantId, fiscalYearId, entityId);
    const lines = await this.balances(tenantId, fiscalYearId);
    const pick = (prefixes: string[]) => lines.filter((l) => prefixes.includes(l.code.slice(0, 2)));

    const revenus = pick(['70', '71', '72', '73', '75', '77', '78', '79']);
    const charges = pick(['60', '61', '62', '63', '64', '65', '66', '67', '68', '69']);
    const produitsHao = pick(['82', '84', '86', '88']);
    const chargesHao = pick(['81', '83', '85', '87']);
    const totalRevenus = -this.sumNet(revenus);
    const totalCharges = this.sumNet(charges);
    const totalProduitsHao = -this.sumNet(produitsHao);
    const totalChargesHao = this.sumNet(chargesHao);
    const resultatAO = this.round2(totalRevenus - totalCharges);
    const resultatHao = this.round2(totalProduitsHao - totalChargesHao);

    return {
      entityId,
      fiscalYear: { id: fiscalYear.id, code: fiscalYear.code },
      revenus,
      charges,
      totalRevenus: this.round2(totalRevenus),
      totalCharges: this.round2(totalCharges),
      resultatActivitesOrdinaires: resultatAO,
      produitsHao,
      chargesHao,
      totalProduitsHao: this.round2(totalProduitsHao),
      totalChargesHao: this.round2(totalChargesHao),
      resultatHao,
      resultatNet: this.round2(resultatAO + resultatHao),
    };
  }

  async tableauEmploisRessources(
    tenantId: string,
    entityId: string,
    fiscalYearId: string,
  ) {
    const fiscalYear = await this.getFiscalYear(tenantId, fiscalYearId, entityId);
    const lines = await this.balances(tenantId, fiscalYearId);
    const byPrefix = (prefixes: string[]) => lines.filter((l) => prefixes.includes(l.code.slice(0, 2)));

    const ressources = byPrefix(['16', '46', '71', '14']);
    const emploisImmobilisations = byPrefix(['20', '21', '22', '23', '24', '25', '26', '27']);
    const chargesFonctionnement = byPrefix(['60', '61', '62', '63', '64', '65', '66', '67']);

    const totalRessources = -this.sumNet(ressources);
    const totalImmobilisations = this.sumNet(emploisImmobilisations);
    const totalCharges = this.sumNet(chargesFonctionnement);
    const totalEmplois = this.round2(totalImmobilisations + totalCharges);

    return {
      entityId,
      fiscalYear: { id: fiscalYear.id, code: fiscalYear.code },
      ressources,
      emploisImmobilisations,
      chargesFonctionnement,
      totals: {
        ressources: this.round2(totalRessources),
        immobilisations: this.round2(totalImmobilisations),
        chargesFonctionnement: this.round2(totalCharges),
        emplois: totalEmplois,
        excedentDeficit: this.round2(totalRessources - totalEmplois),
      },
    };
  }

  async smt(tenantId: string, entityId: string, fiscalYearId: string) {
    const fiscalYear = await this.getFiscalYear(tenantId, fiscalYearId, entityId);
    const lines = await this.balances(tenantId, fiscalYearId);
    const byClass = (cls: number[]) => lines.filter((l) => cls.includes(Number(l.code.slice(0, 1))));
    const actif = byClass([2, 3, 5]);
    const passif = byClass([1, 4].filter((c) => c !== 0));
    const revenus = byClass([7]);
    const charges = byClass([6]);
    return {
      entityId,
      fiscalYear: { id: fiscalYear.id, code: fiscalYear.code },
      bilan: {
        actif,
        passif,
        totalActif: this.round2(this.sumNet(actif)),
        totalPassif: this.round2(-this.sumNet(passif)),
      },
      compteResultat: {
        revenus,
        charges,
        totalRevenus: this.round2(-this.sumNet(revenus)),
        totalCharges: this.round2(this.sumNet(charges)),
        solde: this.round2(-this.sumNet(revenus) - this.sumNet(charges)),
      },
    };
  }

  async bailleur(
    tenantId: string,
    entityId: string,
    donorId: string,
    fiscalYearId: string,
  ) {
    await this.getFiscalYear(tenantId, fiscalYearId, entityId);
    const donor = await this.prisma.donor.findFirst({
      where: { tenantId, id: donorId, entityId },
    });
    if (!donor) {
      throw new NotFoundException('Bailleur introuvable');
    }
    const entries = await this.prisma.entry.findMany({
      where: { tenantId, entityId, donorId, fiscalYearId, status: 'VALIDATED' },
      include: { lines: { include: { account: true } } },
      orderBy: { entryDate: 'asc' },
    });
    let fondsRecus = 0;
    let depenses = 0;
    const detail = entries.map((entry) => {
      const entryDebit = entry.lines.reduce((s, l) => s + Number(l.debit), 0);
      const entryCredit = entry.lines.reduce((s, l) => s + Number(l.credit), 0);
      const touchesFonds = entry.lines.some((l) => l.account.code.startsWith('16') || l.account.code.startsWith('46'));
      if (touchesFonds && entryCredit > entryDebit) {
        fondsRecus += entryCredit - entryDebit;
      }
      depenses += entryDebit - (touchesFonds ? entryCredit - entryDebit : 0);
      return {
        date: entry.entryDate.toISOString().slice(0, 10),
        description: entry.description,
        debit: this.round2(entryDebit),
        credit: this.round2(entryCredit),
      };
    });
    return {
      donor: { id: donor.id, name: donor.name, kind: donor.kind },
      fondsRecus: this.round2(fondsRecus),
      depenses: this.round2(depenses),
      solde: this.round2(fondsRecus - depenses),
      detail,
    };
  }

  private async balances(tenantId: string, fiscalYearId: string): Promise<ReportLine[]> {
    const grouped = await this.prisma.entryLine.groupBy({
      by: ['accountId'],
      where: {
        tenantId,
        entry: { fiscalYearId, status: 'VALIDATED', isClosing: false },
      },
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
        return {
          code: account.code,
          label: account.label,
          debit,
          credit,
          net: this.round2(debit - credit),
        };
      })
      .sort((a, b) => a.code.localeCompare(b.code));
  }

  private sumNet(lines: ReportLine[]): number {
    return lines.reduce((s, l) => s + l.net, 0);
  }

  private async resultatNet(tenantId: string, fiscalYearId: string): Promise<number> {
    const lines = await this.balances(tenantId, fiscalYearId);
    const result = lines.reduce((s, l) => {
      const cls = Number(l.code.slice(0, 1));
      if (cls === 6 || cls === 7 || cls === 8) {
        return s - l.net;
      }
      return s;
    }, 0);
    return this.round2(result);
  }

  private round2(value: number): number {
    return Math.round(value * 100) / 100;
  }

  private async getFiscalYear(tenantId: string, fiscalYearId: string, entityId: string) {
    const fiscalYear = await this.prisma.fiscalYear.findFirst({
      where: { tenantId, id: fiscalYearId, entityId },
    });
    if (!fiscalYear) {
      throw new NotFoundException('Exercice introuvable pour cette entité');
    }
    return fiscalYear;
  }
}
