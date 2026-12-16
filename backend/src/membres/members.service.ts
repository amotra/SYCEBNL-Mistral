import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateMemberInput {
  entityId: string;
  code: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  category?: string;
  admissionDate?: string;
}

export interface CreateContributionInput {
  entityId: string;
  memberId: string;
  label: string;
  amount: number;
  revenueAccountCode?: string;
  paymentAccountCode?: string;
  receiptNumber?: string;
  receivedAt?: string;
}

@Injectable()
export class MembersService {
  constructor(private readonly prisma: PrismaService) {}

  async createMember(tenantId: string, input: CreateMemberInput) {
    return this.prisma.member.create({
      data: {
        tenantId,
        entityId: input.entityId,
        code: input.code,
        firstName: input.firstName,
        lastName: input.lastName,
        email: input.email,
        phone: input.phone,
        category: input.category ?? 'MEMBRE',
        admissionDate: input.admissionDate ? new Date(input.admissionDate) : null,
      },
    });
  }

  listMembers(tenantId: string, entityId: string, activeOnly?: boolean) {
    return this.prisma.member.findMany({
      where: { tenantId, entityId, ...(activeOnly ? { isActive: true } : {}) },
      orderBy: { code: 'asc' },
    });
  }

  async updateMember(tenantId: string, id: string, input: Partial<CreateMemberInput> & { isActive?: boolean }) {
    const member = await this.prisma.member.findFirst({ where: { tenantId, id } });
    if (!member) throw new NotFoundException('Adhérent introuvable');
    return this.prisma.member.update({
      where: { id: member.id },
      data: {
        ...(input.firstName ? { firstName: input.firstName } : {}),
        ...(input.lastName ? { lastName: input.lastName } : {}),
        ...(input.email !== undefined ? { email: input.email } : {}),
        ...(input.phone !== undefined ? { phone: input.phone } : {}),
        ...(input.category ? { category: input.category } : {}),
        ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
      },
    });
  }

  async createContribution(tenantId: string, userId: string, input: CreateContributionInput) {
    if (input.amount <= 0) throw new BadRequestException('Montant de cotisation invalide');
    const receivedAt = input.receivedAt ? new Date(input.receivedAt) : new Date();
    const fiscalYearId = await this.fiscalYearForDate(tenantId, input.entityId, receivedAt);
    const periodId = await this.periodIdFor(tenantId, fiscalYearId, receivedAt);
    const revenueAccountCode = input.revenueAccountCode ?? '701';
    const paymentAccountCode = input.paymentAccountCode ?? '571';
    const member = await this.prisma.member.findFirst({
      where: { tenantId, id: input.memberId },
    });
    if (!member) throw new NotFoundException('Adhérent introuvable');
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId: input.entityId, code: { in: [revenueAccountCode, paymentAccountCode] } },
      select: { id: true, code: true },
    });
    const byCode = new Map(accounts.map((a) => [a.code, a.id]));
    for (const code of [revenueAccountCode, paymentAccountCode]) {
      if (!byCode.has(code)) throw new NotFoundException(`Compte ${code} manquant`);
    }
    const journalCode = paymentAccountCode === '571' ? 'CA' : 'BQ';
    const journal = await this.prisma.journal.findFirst({
      where: { tenantId, entityId: input.entityId, code: journalCode },
    });
    if (!journal) throw new NotFoundException(`Journal ${journalCode} manquant`);
    const entry = await this.prisma.entry.create({
      data: {
        tenantId,
        entityId: input.entityId,
        fiscalYearId,
        periodId,
        journalId: journal.id,
        entryDate: receivedAt,
        description: `Cotisation ${member.code} — ${member.firstName} ${member.lastName}`,
        reference: input.receiptNumber,
        status: 'VALIDATED',
        createdByUserId: userId,
        validatedAt: new Date(),
        validatedByUserId: userId,
        lines: {
          create: [
            { tenantId, accountId: byCode.get(paymentAccountCode)!, label: `Cotisation ${member.code}`, debit: this.round2(input.amount), credit: 0 },
            { tenantId, accountId: byCode.get(revenueAccountCode)!, label: `Cotisation ${member.code}`, debit: 0, credit: this.round2(input.amount) },
          ],
        },
      },
    });
    return this.prisma.memberContribution.create({
      data: {
        tenantId,
        entityId: input.entityId,
        memberId: input.memberId,
        label: input.label,
        amount: this.round2(input.amount),
        revenueAccountCode,
        paymentAccountCode,
        receiptNumber: input.receiptNumber,
        receivedAt,
        entryId: entry.id,
      },
    });
  }

  listContributions(tenantId: string, entityId: string, memberId?: string) {
    return this.prisma.memberContribution.findMany({
      where: { tenantId, entityId, ...(memberId ? { memberId } : {}) },
      include: { member: { select: { code: true, firstName: true, lastName: true, category: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async contributionsReport(tenantId: string, entityId: string, fiscalYearId: string) {
    const fiscalYear = await this.prisma.fiscalYear.findFirst({
      where: { tenantId, id: fiscalYearId },
    });
    if (!fiscalYear) throw new NotFoundException('Exercice introuvable');
    const contributions = await this.prisma.memberContribution.findMany({
      where: { tenantId, entityId, receivedAt: { gte: fiscalYear.startDate, lte: fiscalYear.endDate } },
      include: { member: { select: { code: true, firstName: true, lastName: true, category: true } } },
    });
    const byAccount = new Map<string, number>();
    const byMember = new Map<string, { memberCode: string; memberName: string; amount: number }>();
    for (const c of contributions) {
      byAccount.set(c.revenueAccountCode, this.round2((byAccount.get(c.revenueAccountCode) ?? 0) + Number(c.amount)));
      const name = `${c.member.firstName} ${c.member.lastName}`;
      const row = byMember.get(c.memberId) ?? { memberCode: c.member.code, memberName: name, amount: 0 };
      row.amount = this.round2(row.amount + Number(c.amount));
      byMember.set(c.memberId, row);
    }
    return {
      fiscalYear: fiscalYear.code,
      total: this.round2(contributions.reduce((s, c) => s + Number(c.amount), 0)),
      byRevenueAccount: [...byAccount.entries()].map(([accountCode, amount]) => ({ accountCode, amount })),
      byMember: [...byMember.values()].sort((a, b) => b.amount - a.amount),
      contributions,
    };
  }

  private async fiscalYearForDate(tenantId: string, entityId: string, date: Date) {
    const fy = await this.prisma.fiscalYear.findFirst({
      where: { tenantId, entityId, startDate: { lte: date }, endDate: { gte: date } },
    });
    if (!fy) throw new NotFoundException(`Aucun exercice couvre le ${date.toISOString().slice(0, 10)}`);
    return fy.id;
  }

  private async periodIdFor(tenantId: string, fiscalYearId: string, date: Date) {
    const period = await this.prisma.period.findFirst({
      where: { fiscalYearId, startDate: { lte: date }, endDate: { gte: date } },
    });
    if (!period) throw new NotFoundException(`Période introuvable pour le ${date.toISOString().slice(0, 10)}`);
    return period.id;
  }

  private round2(value: number): number {
    return Math.round(value * 100) / 100;
  }
}
