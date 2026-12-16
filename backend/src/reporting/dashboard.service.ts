import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface BalanceLine {
  code: string;
  label: string;
  debit: number;
  credit: number;
  net: number;
}

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async kpis(tenantId: string, entityId: string, fiscalYearId: string) {
    const fiscalYear = await this.prisma.fiscalYear.findFirst({
      where: { tenantId, id: fiscalYearId, entityId },
    });
    if (!fiscalYear) throw new NotFoundException('Exercice introuvable pour cette entité');
    const entity = await this.prisma.entity.findFirst({ where: { tenantId, id: entityId } });
    if (!entity) throw new NotFoundException('Entité introuvable');

    const lines = await this.balances(tenantId, fiscalYearId);
    const net = (prefixes: string[]) =>
      this.round2(lines.filter((l) => prefixes.includes(l.code.slice(0, 2))).reduce((s, l) => s + l.net, 0));

    const produits = this.round2(-net(['70', '71', '72', '73', '75', '77', '78', '79']));
    const charges = this.round2(net(['60', '61', '62', '63', '64', '65', '66', '67', '68', '69']));
    const tresorerie = this.round2(net(['50', '51', '52', '53', '55', '57', '58', '56']));
    const creances = this.round2(net(['41']));
    const dettesFournisseurs = this.round2(-net(['40']));
    const fondsDedies = this.round2(-net(['13', '16', '46']));
    const immobilisationsNet = this.round2(net(['20', '21', '22', '23', '24', '25', '26', '27', '28', '29']));
    const resultatNet = this.round2(produits - charges);

    const [payroll, dons, budget, chargesParClasse, produitsParClasse, derniersMouvements] = await Promise.all([
      this.payrollKpis(tenantId, entityId, fiscalYear),
      this.donsKpis(tenantId, entityId, fiscalYear),
      this.budgetKpis(tenantId, fiscalYearId),
      this.parClasse(tenantId, fiscalYearId, ['60', '61', '62', '63', '64', '65', '66', '67'], true),
      this.parClasse(tenantId, fiscalYearId, ['70', '71', '72', '73', '75', '77', '78', '79'], false),
      this.derniersMouvements(tenantId, entityId),
    ]);

    return {
      entity: { id: entity.id, name: entity.name, type: entity.type, system: entity.system, currency: entity.currency },
      fiscalYear: {
        id: fiscalYear.id,
        code: fiscalYear.code,
        startDate: fiscalYear.startDate.toISOString().slice(0, 10),
        endDate: fiscalYear.endDate.toISOString().slice(0, 10),
      },
      kpis: {
        produits,
        charges,
        resultatNet,
        tresorerie,
        creances,
        dettesFournisseurs,
        fondsDedies,
        immobilisationsNet,
        equilibre: tresorerie + creances - dettesFournisseurs,
      },
      payroll,
      dons,
      budget,
      chargesParClasse,
      produitsParClasse,
      derniersMouvements,
    };
  }

  private async payrollKpis(tenantId: string, entityId: string, fiscalYear: { startDate: Date; endDate: Date }) {
    const periods = await this.prisma.payrollPeriod.findMany({
      where: { tenantId, entityId },
      include: { payslips: true },
    });
    const relevant = periods.filter((p) => {
      const d = new Date(Date.UTC(p.year, p.month - 1, 28));
      return d >= fiscalYear.startDate && d <= fiscalYear.endDate;
    });
    const payslips = relevant.flatMap((p) => p.payslips);
    return {
      effectif: new Set(payslips.map((p) => p.employeeId)).size,
      masseSalariale: this.round2(payslips.reduce((s, p) => s + Number(p.grossSalary), 0)),
      coutEmployeur: this.round2(payslips.reduce((s, p) => s + Number(p.grossSalary) + Number(p.cnssEmployer), 0)),
    };
  }

  private async donsKpis(tenantId: string, entityId: string, fiscalYear: { startDate: Date; endDate: Date }) {
    const entries = await this.prisma.donorRegistryEntry.findMany({
      where: { tenantId, entityId, receivedAt: { gte: fiscalYear.startDate, lte: fiscalYear.endDate } },
    });
    return {
      count: entries.length,
      total: this.round2(entries.reduce((s, e) => s + Number(e.valorizationXof), 0)),
    };
  }

  private async budgetKpis(tenantId: string, fiscalYearId: string) {
    const budgets = await this.prisma.budget.findMany({ where: { tenantId, fiscalYearId } });
    const totalBudget = this.round2(budgets.reduce((s, b) => s + Number(b.amountBudget), 0));
    const totalSpent = this.round2(budgets.reduce((s, b) => s + Number(b.amountSpent), 0));
    return {
      lignes: budgets.length,
      totalBudget,
      totalSpent,
      tauxExecution: totalBudget > 0 ? this.round2((totalSpent / totalBudget) * 100) : null,
    };
  }

  private async parClasse(tenantId: string, fiscalYearId: string, prefixes: string[], debitPositive: boolean) {
    const lines = await this.balances(tenantId, fiscalYearId);
    const map = new Map<string, number>();
    for (const prefix of prefixes) {
      const total = lines
        .filter((l) => l.code.startsWith(prefix))
        .reduce((s, l) => s + (debitPositive ? l.net : -l.net), 0);
      if (total !== 0) map.set(prefix, this.round2(total));
    }
    return [...map.entries()].map(([classe, montant]) => ({ classe, montant }));
  }

  private async derniersMouvements(tenantId: string, entityId: string) {
    const entries = await this.prisma.entry.findMany({
      where: { tenantId, entityId, status: 'VALIDATED' },
      orderBy: { createdAt: 'desc' },
      take: 8,
      select: {
        id: true,
        entryDate: true,
        description: true,
        pieceNumber: true,
        journal: { select: { code: true, label: true } },
      },
    });
    return entries.map((e) => ({
      id: e.id,
      date: e.entryDate.toISOString().slice(0, 10),
      description: e.description,
      piece: e.pieceNumber ?? null,
      journal: e.journal.code,
    }));
  }

  private async balances(tenantId: string, fiscalYearId: string): Promise<BalanceLine[]> {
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

  private round2(value: number): number {
    return Math.round(value * 100) / 100;
  }
}
