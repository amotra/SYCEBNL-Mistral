import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

const P_L_CLASSES = [6, 7, 8];
const BALANCE_CLASSES = [1, 2, 3, 4, 5];
const CHARGES_HAO_PREFIXES = ['81', '83', '85', '87'];

interface AccountTotals {
  revenues: number;
  expenses: number;
  revenuesHao: number;
  chargesHao: number;
  resultatNet: number;
  balanceByAccount: Map<string, number>;
}

export interface ClosingChecklist {
  fiscalYearId: string;
  fiscalYearCode: string;
  status: string;
  drafts: number;
  openPeriods: number;
  totals: Omit<AccountTotals, 'balanceByAccount'>;
  resultatNet: number;
  ready: boolean;
  checks: Array<{ label: string; ok: boolean; blocking?: boolean }>;
}

@Injectable()
export class ClosingService {
  private readonly logger = new Logger(ClosingService.name);
  private readonly accountCodeCache = new Map<string, string>();

  constructor(private readonly prisma: PrismaService) {}

  async checklist(tenantId: string, fiscalYearId: string): Promise<ClosingChecklist> {
    const fiscalYear = await this.getFiscalYear(tenantId, fiscalYearId);
    const [drafts, openPeriods, balances] = await Promise.all([
      this.prisma.entry.count({
        where: { tenantId, fiscalYearId, status: 'DRAFT' },
      }),
      this.prisma.period.count({
        where: { fiscalYearId, status: 'OPEN' },
      }),
      this.computeBalances(tenantId, fiscalYearId),
    ]);
    return {
      fiscalYearId,
      fiscalYearCode: fiscalYear.code,
      status: fiscalYear.status,
      drafts,
      openPeriods,
      totals: {
        revenues: balances.revenues,
        expenses: balances.expenses,
        revenuesHao: balances.revenuesHao,
        chargesHao: balances.chargesHao,
        resultatNet: balances.resultatNet,
      },
      resultatNet: balances.resultatNet,
      ready: drafts === 0,
      checks: [
        { label: 'Aucun brouillon restant', ok: drafts === 0 },
        { label: 'Toutes les périodes sont fermées', ok: openPeriods === 0, blocking: false },
      ],
    };
  }

  async runClosing(tenantId: string, userId: string, fiscalYearId: string) {
    const fiscalYear = await this.getFiscalYear(tenantId, fiscalYearId);
    if (fiscalYear.status === 'CLOSED') {
      throw new BadRequestException('Exercice déjà clôturé');
    }
    const drafts = await this.prisma.entry.count({
      where: { tenantId, fiscalYearId, status: 'DRAFT' },
    });
    if (drafts > 0) {
      throw new BadRequestException(
        `${drafts} brouillon(s) : validez toutes les écritures avant la clôture`,
      );
    }

    await this.prisma.fiscalYear.update({
      where: { id: fiscalYearId },
      data: { status: 'CLOSING' },
    });
    try {
      const balances = await this.computeBalances(tenantId, fiscalYearId);
      const entity = await this.prisma.entity.findFirst({
        where: { tenantId, id: fiscalYear.entityId },
      });
      if (!entity) {
        throw new NotFoundException('Entité introuvable');
      }

      const closingEntry = await this.postClosingResultEntry(
        tenantId,
        userId,
        fiscalYearId,
        fiscalYear,
        balances,
      );
      const allocation = await this.postResultAllocation(
        tenantId,
        userId,
        fiscalYearId,
        fiscalYear,
        entity.type,
        balances.resultatNet,
      );
      const opening = await this.postOpeningEntry(
        tenantId,
        userId,
        fiscalYear,
        balances.balanceByAccount,
      );

      await this.prisma.period.updateMany({
        where: { fiscalYearId },
        data: { status: 'CLOSED', closedAt: new Date() },
      });

      const closingState = {
        closedAt: new Date().toISOString(),
        resultatNet: balances.resultatNet,
        totals: {
          revenues: balances.revenues,
          expenses: balances.expenses,
          revenuesHao: balances.revenuesHao,
          chargesHao: balances.chargesHao,
        },
        closingEntryId: closingEntry.id,
        allocationEntryId: allocation.id,
        allocationTarget: allocation.target,
        openingEntryId: opening?.id ?? null,
      };
      const closed = await this.prisma.fiscalYear.update({
        where: { id: fiscalYearId },
        data: {
          status: 'CLOSED',
          closedAt: new Date(),
          closedByUserId: userId,
          closingState,
        },
      });
      await this.prisma.auditLog.create({
        data: {
          tenantId,
          userId,
          action: 'FISCAL_YEAR_CLOSED',
          payload: { fiscalYearId, ...closingState },
        },
      });
      return { fiscalYear: closed, closingState };
    } catch (error) {
      await this.prisma.fiscalYear
        .update({ where: { id: fiscalYearId }, data: { status: 'OPEN' } })
        .catch(() => undefined);
      throw error;
    }
  }

  private async postClosingResultEntry(
    tenantId: string,
    userId: string,
    fiscalYearId: string,
    fiscalYear: { entityId: string; code: string; endDate: Date },
    balances: AccountTotals,
  ) {
    const journal = await this.getJournal(tenantId, fiscalYear.entityId, 'OD');
    const accountIds = await this.accountIdsByCode(tenantId, fiscalYear.entityId);
    const lines: Array<{ accountId: string; label: string; debit: number; credit: number }> = [];
    for (const [accountId, net] of balances.balanceByAccount) {
      const code = await this.accountCode(accountId);
      if (!P_L_CLASSES.includes(Number(code.slice(0, 1)))) continue;
      if (net === 0) continue;
      lines.push(
        net < 0
          ? { accountId, label: `Solde clôture ${code}`, debit: this.round2(-net), credit: 0 }
          : { accountId, label: `Solde clôture ${code}`, debit: 0, credit: this.round2(net) },
      );
    }
    if (balances.resultatNet >= 0) {
      lines.push({
        accountId: accountIds.get('131')!,
        label: 'Excédent de l’exercice',
        debit: 0,
        credit: balances.resultatNet,
      });
    } else {
      lines.push({
        accountId: accountIds.get('139')!,
        label: 'Déficit de l’exercice',
        debit: this.round2(-balances.resultatNet),
        credit: 0,
      });
    }
    return this.createEntry(tenantId, userId, {
      entityId: fiscalYear.entityId,
      fiscalYearId,
      journalId: journal.id,
      entryDate: fiscalYear.endDate,
      description: `[CLÔTURE] Soldes des comptes de gestion — exercice ${fiscalYear.code}`,
      isClosing: true,
      lines,
    });
  }

  private async postResultAllocation(
    tenantId: string,
    userId: string,
    fiscalYearId: string,
    fiscalYear: { entityId: string; code: string; endDate: Date },
    entityType: string,
    resultatNet: number,
  ) {
    if (resultatNet === 0) {
      return { id: 'n/a', target: 'Aucune affectation (résultat nul)' };
    }
    const accountIds = await this.accountIdsByCode(tenantId, fiscalYear.entityId);
    const journal = await this.getJournal(tenantId, fiscalYear.entityId, 'OD');
    let targetCode: string;
    let target: string;
    if (entityType === 'ONG_PROJET') {
      targetCode = '165';
      target = 'Fonds affectés à un projet spécifique (solde des opérations de l’exercice)';
    } else {
      targetCode = '128';
      target = 'Résultat net en instance d’affectation (affectation statutaire à confirmer en AG)';
    }
    const lines =
      resultatNet > 0
        ? [
            {
              accountId: accountIds.get('131')!,
              label: 'Affectation de l’excédent',
              debit: resultatNet,
              credit: 0,
            },
            {
              accountId: accountIds.get(targetCode)!,
              label: target,
              debit: 0,
              credit: resultatNet,
            },
          ]
        : [
            {
              accountId: accountIds.get('129')!,
              label: 'Report du déficit',
              debit: this.round2(-resultatNet),
              credit: 0,
            },
            {
              accountId: accountIds.get('139')!,
              label: 'Solde du déficit',
              debit: 0,
              credit: this.round2(-resultatNet),
            },
          ];
    const entry = await this.createEntry(tenantId, userId, {
      entityId: fiscalYear.entityId,
      fiscalYearId,
      journalId: journal.id,
      entryDate: fiscalYear.endDate,
      description: `[CLÔTURE] Affectation du résultat — exercice ${fiscalYear.code}`,
      isClosing: true,
      lines,
    });
    return { id: entry.id, target };
  }

  private async postOpeningEntry(
    tenantId: string,
    userId: string,
    fiscalYear: { entityId: string; code: string; endDate: Date },
    balanceByAccount: Map<string, number>,
  ) {
    const next = await this.prisma.fiscalYear.findFirst({
      where: { tenantId, entityId: fiscalYear.entityId, startDate: { gt: fiscalYear.endDate } },
      orderBy: { startDate: 'asc' },
    });
    if (!next) {
      this.logger.log(`Pas d'exercice suivant pour ${fiscalYear.code} : à-nouveaux différés`);
      return null;
    }
    const journal = await this.getJournal(tenantId, fiscalYear.entityId, 'AN');
    const lines: Array<{ accountId: string; label: string; debit: number; credit: number }> = [];
    for (const [accountId, net] of balanceByAccount) {
      const code = await this.accountCode(accountId);
      if (!BALANCE_CLASSES.includes(Number(code.slice(0, 1)))) continue;
      if (net === 0) continue;
      lines.push(
        net > 0
          ? { accountId, label: `À nouveau ${code}`, debit: this.round2(net), credit: 0 }
          : { accountId, label: `À nouveau ${code}`, debit: 0, credit: this.round2(-net) },
      );
    }
    if (!lines.length) {
      return null;
    }
    return this.createEntry(tenantId, userId, {
      entityId: fiscalYear.entityId,
      fiscalYearId: next.id,
      journalId: journal.id,
      entryDate: next.startDate,
      description: `[OUVERTURE] À nouveaux depuis l'exercice ${fiscalYear.code}`,
      isOpening: true,
      isClosing: false,
      lines,
    });
  }

  private async computeBalances(tenantId: string, fiscalYearId: string): Promise<AccountTotals> {
    const grouped = await this.prisma.entryLine.groupBy({
      by: ['accountId'],
      where: {
        tenantId,
        entry: { fiscalYearId, status: 'VALIDATED' },
      },
      _sum: { debit: true, credit: true },
    });
    const accountIds = grouped.map((g) => g.accountId);
    const accounts = await this.prisma.account.findMany({
      where: { id: { in: accountIds } },
      select: { id: true, code: true, class: true },
    });
    const byId = new Map<string, { code: string; class: number }>();
    for (const a of accounts) {
      byId.set(a.id, a);
    }
    const balanceByAccount = new Map<string, number>();
    let revenues = 0;
    let expenses = 0;
    let revenuesHao = 0;
    let chargesHao = 0;
    for (const g of grouped) {
      const account = byId.get(g.accountId);
      if (!account) continue;
      const net = this.round2(Number(g._sum.debit ?? 0) - Number(g._sum.credit ?? 0));
      balanceByAccount.set(g.accountId, net);
      const prefix = account.code.slice(0, 2);
      if (account.class === 7) {
        revenues = this.round2(revenues - net);
      } else if (account.class === 6) {
        expenses = this.round2(expenses + net);
      } else if (account.class === 8) {
        if (CHARGES_HAO_PREFIXES.includes(prefix)) {
          chargesHao = this.round2(chargesHao + net);
        } else {
          revenuesHao = this.round2(revenuesHao - net);
        }
      }
    }
    const resultatNet = this.round2(revenues - expenses + revenuesHao - chargesHao);
    return { revenues, expenses, revenuesHao, chargesHao, resultatNet, balanceByAccount };
  }

  private async getJournal(tenantId: string, entityId: string, code: string) {
    const journal = await this.prisma.journal.findFirst({
      where: { tenantId, entityId, code },
    });
    if (!journal) {
      throw new NotFoundException(`Journal ${code} manquant pour l'entité`);
    }
    return journal;
  }

  private async accountIdsByCode(tenantId: string, entityId: string) {
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId, code: { in: ['131', '139', '128', '129', '165'] } },
      select: { id: true, code: true },
    });
    const map = new Map<string, string>();
    for (const a of accounts) {
      map.set(a.code, a.id);
    }
    return map;
  }

  private async accountCode(accountId: string): Promise<string> {
    const cached = this.accountCodeCache.get(accountId);
    if (cached) return cached;
    const account = await this.prisma.account.findUnique({
      where: { id: accountId },
      select: { code: true },
    });
    if (!account) {
      throw new NotFoundException(`Compte ${accountId} introuvable`);
    }
    this.accountCodeCache.set(accountId, account.code);
    return account.code;
  }

  private async createEntry(
    tenantId: string,
    userId: string,
    input: {
      entityId: string;
      fiscalYearId: string;
      journalId: string;
      entryDate: Date;
      description: string;
      isClosing: boolean;
      isOpening?: boolean;
      lines: Array<{ accountId: string; label: string; debit: number; credit: number }>;
    },
  ) {
    const period = await this.prisma.period.findFirst({
      where: {
        fiscalYearId: input.fiscalYearId,
        startDate: { lte: input.entryDate },
        endDate: { gte: input.entryDate },
      },
    });
    if (!period) {
      throw new BadRequestException('Période de clôture introuvable');
    }
    const totalDebit = this.round2(input.lines.reduce((s, l) => s + l.debit, 0));
    const totalCredit = this.round2(input.lines.reduce((s, l) => s + l.credit, 0));
    if (totalDebit !== totalCredit) {
      throw new BadRequestException(
        `Écriture de clôture déséquilibrée : ${totalDebit} ≠ ${totalCredit}`,
      );
    }
    return this.prisma.entry.create({
      data: {
        tenantId,
        entityId: input.entityId,
        fiscalYearId: input.fiscalYearId,
        periodId: period.id,
        journalId: input.journalId,
        entryDate: input.entryDate,
        description: input.description,
        isClosing: input.isClosing,
        isOpening: input.isOpening ?? false,
        status: 'VALIDATED',
        createdByUserId: userId,
        validatedAt: new Date(),
        validatedByUserId: userId,
        lines: { create: input.lines.map((l) => ({ tenantId, ...l })) },
      },
      include: { lines: true },
    });
  }

  private round2(value: number): number {
    return Math.round(value * 100) / 100;
  }

  private async getFiscalYear(tenantId: string, fiscalYearId: string) {
    const fiscalYear = await this.prisma.fiscalYear.findFirst({
      where: { tenantId, id: fiscalYearId },
    });
    if (!fiscalYear) {
      throw new NotFoundException('Exercice introuvable');
    }
    return fiscalYear;
  }
}
