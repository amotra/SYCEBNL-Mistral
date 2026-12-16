import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateGrantInput {
  entityId: string;
  donorId: string;
  projectId: string;
  grantNumber: string;
  category?: string;
  currency?: string;
  originalAmount?: number;
  exchangeRate?: number;
  totalAmount?: number;
  startDate?: string;
  endDate?: string;
  notes?: string;
}

export interface ExpenseLine {
  accountCode: string;
  label: string;
  amount: number;
}

const FUND_ACCOUNT_PREFIXES = ['13', '16', '46'];

@Injectable()
export class GrantsService {
  constructor(private readonly prisma: PrismaService) {}

  async createProject(tenantId: string, input: { entityId: string; code: string; name: string; startDate?: string; endDate?: string }) {
    return this.prisma.project.create({
      data: {
        tenantId,
        entityId: input.entityId,
        code: input.code,
        name: input.name,
        startDate: input.startDate ? new Date(input.startDate) : null,
        endDate: input.endDate ? new Date(input.endDate) : null,
      },
    });
  }

  listProjects(tenantId: string, entityId: string) {
    return this.prisma.project.findMany({ where: { tenantId, entityId }, orderBy: { code: 'asc' } });
  }

  async createDonor(tenantId: string, input: { entityId: string; code: string; name: string; kind?: 'BAILLEUR' | 'MEMBRE' | 'AUTRE'; notes?: string }) {
    return this.prisma.donor.create({
      data: {
        tenantId,
        entityId: input.entityId,
        code: input.code,
        name: input.name,
        kind: input.kind ?? 'BAILLEUR',
        notes: input.notes,
      },
    });
  }

  listDonors(tenantId: string, entityId: string) {
    return this.prisma.donor.findMany({ where: { tenantId, entityId }, orderBy: { code: 'asc' } });
  }

  async createGrant(tenantId: string, input: CreateGrantInput) {
    const currency = input.currency ?? 'XOF';
    const category = input.category ?? 'AUTRE';
    let totalAmount = input.totalAmount;
    if (currency !== 'XOF') {
      if (!input.originalAmount || !input.exchangeRate) {
        throw new BadRequestException('Convention en devise : montant d\'origine et taux de conversion obligatoires');
      }
      if (totalAmount === undefined) totalAmount = this.round2(input.originalAmount * input.exchangeRate);
    }
    if (!totalAmount || totalAmount <= 0) throw new BadRequestException('Montant de la convention invalide');
    const donor = await this.prisma.donor.findFirst({ where: { tenantId, id: input.donorId } });
    if (!donor) throw new NotFoundException('Bailleur introuvable');
    const project = await this.prisma.project.findFirst({ where: { tenantId, id: input.projectId } });
    if (!project) throw new NotFoundException('Projet introuvable');
    return this.prisma.fundingGrant.create({
      data: {
        tenantId,
        entityId: input.entityId,
        donorId: input.donorId,
        projectId: input.projectId,
        grantNumber: input.grantNumber,
        category,
        currency,
        originalAmount: input.originalAmount ?? null,
        exchangeRate: input.exchangeRate ?? null,
        totalAmount,
        startDate: input.startDate ? new Date(input.startDate) : null,
        endDate: input.endDate ? new Date(input.endDate) : null,
        notes: input.notes,
      },
    });
  }

  listGrants(tenantId: string, entityId: string, donorId?: string, projectId?: string) {
    return this.prisma.fundingGrant.findMany({
      where: { tenantId, entityId, ...(donorId ? { donorId } : {}), ...(projectId ? { projectId } : {}) },
      orderBy: { createdAt: 'desc' },
    });
  }

  async projectReport(tenantId: string, entityId: string, projectId: string, fiscalYearId?: string) {
    const project = await this.prisma.project.findFirst({ where: { tenantId, id: projectId, entityId } });
    if (!project) throw new NotFoundException('Projet introuvable');
    const entries = await this.prisma.entry.findMany({
      where: {
        tenantId,
        entityId,
        projectId,
        status: 'VALIDATED',
        ...(fiscalYearId ? { fiscalYearId } : {}),
      },
      include: { lines: { include: { account: { select: { code: true, label: true } } } }, donor: { select: { code: true, name: true } } },
      orderBy: { entryDate: 'asc' },
    });
    let fondsRecus = 0;
    const depensesParCompte = new Map<string, ExpenseLine>();
    const detail = [];
    for (const entry of entries) {
      const fundLines = entry.lines.filter((l) => FUND_ACCOUNT_PREFIXES.some((p) => l.account.code.startsWith(p)));
      const fundNet = fundLines.reduce((s, l) => s + Number(l.credit) - Number(l.debit), 0);
      if (fundNet > 0) fondsRecus = this.round2(fondsRecus + fundNet);
      for (const line of entry.lines) {
        if (!line.account.code.startsWith('6')) continue;
        const amount = this.round2(Number(line.debit) - Number(line.credit));
        if (amount === 0) continue;
        const existing = depensesParCompte.get(line.account.code);
        if (existing) existing.amount = this.round2(existing.amount + amount);
        else depensesParCompte.set(line.account.code, { accountCode: line.account.code, label: line.account.label, amount });
      }
      detail.push({
        date: entry.entryDate.toISOString().slice(0, 10),
        description: entry.description,
        donor: entry.donor?.name ?? null,
        entryNet: this.round2(entry.lines.reduce((s, l) => s + Number(l.debit) - Number(l.credit), 0)),
      });
    }
    const depenses = [...depensesParCompte.values()].sort((a, b) => b.amount - a.amount);
    const budgets = await this.prisma.budget.findMany({
      where: { tenantId, projectCode: project.code, ...(fiscalYearId ? { fiscalYearId } : {}) },
    });
    const totalBudget = this.round2(budgets.reduce((s, b) => s + Number(b.amountBudget), 0));
    const totalDepenses = this.round2(depenses.reduce((s, d) => s + d.amount, 0));
    const grants = await this.prisma.fundingGrant.findMany({ where: { tenantId, projectId } });
    return {
      project: { id: project.id, code: project.code, name: project.name },
      period: fiscalYearId ? 'exercice' : 'tout historique',
      fondsRecus,
      depenses,
      totalDepenses,
      budget: {
        totalBudget,
        totalDepenses,
        executionRate: totalBudget > 0 ? this.round2((totalDepenses / totalBudget) * 100) : null,
        lines: budgets.map((b) => ({
          label: b.label,
          amountBudget: Number(b.amountBudget),
          amountSpent: Number(b.amountSpent),
          remaining: this.round2(Number(b.amountBudget) - Number(b.amountSpent)),
        })),
      },
      solde: this.round2(fondsRecus - totalDepenses),
      grants: grants.map((g) => ({ grantNumber: g.grantNumber, totalAmount: g.totalAmount, status: g.status })),
      detail,
    };
  }

  async donorReport(tenantId: string, entityId: string, donorId: string, fiscalYearId?: string) {
    const donor = await this.prisma.donor.findFirst({ where: { tenantId, id: donorId, entityId } });
    if (!donor) throw new NotFoundException('Bailleur introuvable');
    const grants = await this.prisma.fundingGrant.findMany({
      where: { tenantId, donorId, entityId },
    });
    const entries = await this.prisma.entry.findMany({
      where: {
        tenantId,
        entityId,
        donorId,
        status: 'VALIDATED',
        ...(fiscalYearId ? { fiscalYearId } : {}),
      },
      include: {
        lines: { include: { account: { select: { code: true } } } },
        project: { select: { code: true, name: true } },
      },
      orderBy: { entryDate: 'asc' },
    });
    const grantNumberByProject = new Map(grants.map((g) => [g.projectId, g.grantNumber]));
    let fondsRecus = 0;
    let depenses = 0;
    const parProjet = new Map<string, { projectId: string; projectCode: string; projectName: string; received: number; spent: number }>();
    for (const entry of entries) {
      const fundLines = entry.lines.filter((l) => FUND_ACCOUNT_PREFIXES.some((p) => l.account.code.startsWith(p)));
      const fundNet = this.round2(fundLines.reduce((s, l) => s + Number(l.credit) - Number(l.debit), 0));
      const entryExpenses = this.round2(
        entry.lines
          .filter((l) => l.account.code.startsWith('6'))
          .reduce((s, l) => s + Number(l.debit) - Number(l.credit), 0),
      );
      if (fundNet > 0) fondsRecus = this.round2(fondsRecus + fundNet);
      depenses = this.round2(depenses + entryExpenses);
      const projectKey = entry.projectId ?? 'SANS_PROJET';
      let row = parProjet.get(projectKey);
      if (!row) {
        row = {
          projectId: entry.projectId ?? 'SANS_PROJET',
          projectCode: entry.project?.code ?? '—',
          projectName: entry.project?.name ?? 'Dépenses non affectées à un projet',
          received: 0,
          spent: 0,
        };
        parProjet.set(projectKey, row);
      }
      if (fundNet > 0) row.received = this.round2(row.received + fundNet);
      row.spent = this.round2(row.spent + entryExpenses);
    }
    const totalEngage = this.round2(grants.reduce((s, g) => s + Number(g.totalAmount), 0));
    return {
      donor: { id: donor.id, code: donor.code, name: donor.name, kind: donor.kind },
      engagements: {
        totalEngage,
        totalRecu: fondsRecus,
        totalDepense: depenses,
        solde: this.round2(fondsRecus - depenses),
        tauxRealisation: totalEngage > 0 ? this.round2((depenses / totalEngage) * 100) : null,
      },
      conventions: grants.map((g) => ({
        grantNumber: g.grantNumber,
        totalAmount: g.totalAmount,
        received: g.receivedAmount,
        startDate: g.startDate?.toISOString().slice(0, 10) ?? null,
        endDate: g.endDate?.toISOString().slice(0, 10) ?? null,
        status: g.status,
      })),
      parProjet: [...parProjet.values()].map((r) => ({
        ...r,
        grantNumber: grantNumberByProject.get(r.projectId) ?? null,
      })),
    };
  }

  private round2(value: number): number {
    return Math.round(value * 100) / 100;
  }
}
