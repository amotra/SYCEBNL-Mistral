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

export interface CreateClientInput {
  entityId: string;
  code: string;
  name: string;
  contactEmail?: string;
  contactPhone?: string;
  accountCode?: string;
}

export interface ClientInvoiceLineInput {
  accountCode: string;
  label: string;
  amount: number;
}

export interface CreateClientInvoiceInput {
  entityId: string;
  clientId: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate?: string;
  lines: ClientInvoiceLineInput[];
}

export interface PayClientInvoiceInput {
  paymentDate: string;
  amount: number;
  paymentAccountCode: string;
}

@Injectable()
export class SalesService {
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

  listMembers(tenantId: string, entityId: string) {
    return this.prisma.member.findMany({
      where: { tenantId, entityId },
      orderBy: { code: 'asc' },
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
    for (const c of contributions) {
      byAccount.set(c.revenueAccountCode, this.round2((byAccount.get(c.revenueAccountCode) ?? 0) + Number(c.amount)));
    }
    return {
      fiscalYear: fiscalYear.code,
      total: this.round2(contributions.reduce((s, c) => s + Number(c.amount), 0)),
      byRevenueAccount: [...byAccount.entries()].map(([accountCode, amount]) => ({ accountCode, amount })),
      contributions,
    };
  }

  async createClient(tenantId: string, input: CreateClientInput) {
    return this.prisma.client.create({
      data: {
        tenantId,
        entityId: input.entityId,
        code: input.code,
        name: input.name,
        contactEmail: input.contactEmail,
        contactPhone: input.contactPhone,
        accountCode: input.accountCode ?? '411',
      },
    });
  }

  listClients(tenantId: string, entityId: string) {
    return this.prisma.client.findMany({
      where: { tenantId, entityId },
      orderBy: { code: 'asc' },
    });
  }

  async createInvoice(tenantId: string, input: CreateClientInvoiceInput) {
    const totalHT = this.round2(input.lines.reduce((s, l) => s + l.amount, 0));
    if (totalHT <= 0) throw new BadRequestException('Montant de facture invalide');
    return this.prisma.clientInvoice.create({
      data: {
        tenantId,
        entityId: input.entityId,
        clientId: input.clientId,
        invoiceNumber: input.invoiceNumber,
        invoiceDate: new Date(input.invoiceDate),
        dueDate: input.dueDate ? new Date(input.dueDate) : null,
        totalHT,
        totalTTC: totalHT,
        lines: {
          create: input.lines.map((l) => ({
            tenantId,
            accountCode: l.accountCode,
            label: l.label,
            amount: this.round2(l.amount),
          })),
        },
      },
    });
  }

  listInvoices(tenantId: string, entityId: string, status?: string) {
    return this.prisma.clientInvoice.findMany({
      where: { tenantId, entityId, ...(status ? { status } : {}) },
      include: { client: { select: { code: true, name: true } }, lines: true },
      orderBy: { invoiceDate: 'desc' },
    });
  }

  async validateInvoice(tenantId: string, userId: string, invoiceId: string) {
    const invoice = await this.getInvoice(tenantId, invoiceId);
    if (invoice.status !== 'DRAFT') throw new BadRequestException('Facture déjà validée');
    const invoiceDate = new Date(invoice.invoiceDate);
    const fiscalYearId = await this.fiscalYearForDate(tenantId, invoice.entityId, invoiceDate);
    const periodId = await this.periodIdFor(tenantId, fiscalYearId, invoiceDate);
    const lineCodes = [...new Set(invoice.lines.map((l) => l.accountCode))];
    const client = await this.prisma.client.findFirst({ where: { tenantId, id: invoice.clientId } });
    if (!client) throw new NotFoundException('Client introuvable');
    const codes = [...lineCodes, client.accountCode];
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId: invoice.entityId, code: { in: codes } },
      select: { id: true, code: true },
    });
    const byCode = new Map(accounts.map((a) => [a.code, a.id]));
    for (const code of codes) {
      if (!byCode.has(code)) throw new NotFoundException(`Compte ${code} manquant`);
    }
    const journal = await this.prisma.journal.findFirst({
      where: { tenantId, entityId: invoice.entityId, code: 'VTE' },
    });
    if (!journal) throw new NotFoundException('Journal VTE manquant');
    const entry = await this.prisma.entry.create({
      data: {
        tenantId,
        entityId: invoice.entityId,
        fiscalYearId,
        periodId,
        journalId: journal.id,
        entryDate: invoiceDate,
        description: `Facture client ${invoice.invoiceNumber} — ${client.name}`,
        reference: invoice.invoiceNumber,
        status: 'VALIDATED',
        createdByUserId: userId,
        validatedAt: new Date(),
        validatedByUserId: userId,
        lines: {
          create: [
            { tenantId, accountId: byCode.get(client.accountCode)!, label: `Facture ${invoice.invoiceNumber}`, debit: Number(invoice.totalTTC), credit: 0 },
            ...invoice.lines.map((l) => ({
              tenantId,
              accountId: byCode.get(l.accountCode)!,
              label: l.label,
              debit: 0,
              credit: this.round2(l.amount),
            })),
          ],
        },
      },
    });
    return this.prisma.clientInvoice.update({
      where: { id: invoice.id },
      data: { status: 'VALIDATED', entryId: entry.id },
    });
  }

  async payInvoice(tenantId: string, userId: string, invoiceId: string, input: PayClientInvoiceInput) {
    const invoice = await this.getInvoice(tenantId, invoiceId);
    if (invoice.status === 'DRAFT') throw new BadRequestException('Facture non validée');
    if (invoice.status === 'PAID') throw new BadRequestException('Facture déjà soldée');
    const remaining = this.round2(Number(invoice.totalTTC) - Number(invoice.paidAmount));
    if (input.amount <= 0 || input.amount > remaining + 0.01) {
      throw new BadRequestException(`Montant invalide, reste à payer : ${remaining}`);
    }
    const paymentDate = new Date(input.paymentDate);
    const fiscalYearId = await this.fiscalYearForDate(tenantId, invoice.entityId, paymentDate);
    const periodId = await this.periodIdFor(tenantId, fiscalYearId, paymentDate);
    const client = await this.prisma.client.findFirst({ where: { tenantId, id: invoice.clientId } });
    if (!client) throw new NotFoundException('Client introuvable');
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId: invoice.entityId, code: { in: [client.accountCode, input.paymentAccountCode] } },
      select: { id: true, code: true },
    });
    const byCode = new Map(accounts.map((a) => [a.code, a.id]));
    for (const code of [client.accountCode, input.paymentAccountCode]) {
      if (!byCode.has(code)) throw new NotFoundException(`Compte ${code} manquant`);
    }
    const journalCode = input.paymentAccountCode === '571' ? 'CA' : 'BQ';
    const journal = await this.prisma.journal.findFirst({
      where: { tenantId, entityId: invoice.entityId, code: journalCode },
    });
    if (!journal) throw new NotFoundException(`Journal ${journalCode} manquant`);
    await this.prisma.entry.create({
      data: {
        tenantId,
        entityId: invoice.entityId,
        fiscalYearId,
        periodId,
        journalId: journal.id,
        entryDate: paymentDate,
        description: `Encaissement facture ${invoice.invoiceNumber} — ${client.name}`,
        reference: invoice.invoiceNumber,
        status: 'VALIDATED',
        createdByUserId: userId,
        validatedAt: new Date(),
        validatedByUserId: userId,
        lines: {
          create: [
            { tenantId, accountId: byCode.get(input.paymentAccountCode)!, label: `Encaissement ${invoice.invoiceNumber}`, debit: this.round2(input.amount), credit: 0 },
            { tenantId, accountId: byCode.get(client.accountCode)!, label: `Encaissement ${invoice.invoiceNumber}`, debit: 0, credit: this.round2(input.amount) },
          ],
        },
      },
    });
    const paidAmount = this.round2(Number(invoice.paidAmount) + input.amount);
    return this.prisma.clientInvoice.update({
      where: { id: invoice.id },
      data: {
        paidAmount,
        paidAt: paidAmount >= Number(invoice.totalTTC) ? paymentDate : null,
        status: paidAmount >= Number(invoice.totalTTC) ? 'PAID' : 'VALIDATED',
      },
    });
  }

  private async getInvoice(tenantId: string, invoiceId: string) {
    const invoice = await this.prisma.clientInvoice.findFirst({
      where: { tenantId, id: invoiceId },
      include: { lines: true },
    });
    if (!invoice) throw new NotFoundException('Facture introuvable');
    return invoice;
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
