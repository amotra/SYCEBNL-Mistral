import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateSupplierInput {
  entityId: string;
  code: string;
  name: string;
  contactEmail?: string;
  contactPhone?: string;
  accountCode?: string;
}

export interface InvoiceLineInput {
  accountCode: string;
  label: string;
  amount: number;
}

export interface CreateInvoiceInput {
  entityId: string;
  supplierId: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate?: string;
  lines: InvoiceLineInput[];
}

export interface PayInvoiceInput {
  paymentDate: string;
  amount: number;
  paymentAccountCode: string;
}

export interface AgingBucket {
  bucket: 'NON_ECHU' | '1_30' | '31_60' | '61_90' | 'PLUS_90';
  amount: number;
  count: number;
}

export interface SupplierBalance {
  supplierId: string;
  supplierCode: string;
  supplierName: string;
  totalDue: number;
  buckets: AgingBucket[];
}

@Injectable()
export class PurchasesService {
  constructor(private readonly prisma: PrismaService) {}

  async createSupplier(tenantId: string, input: CreateSupplierInput) {
    return this.prisma.supplier.create({
      data: {
        tenantId,
        entityId: input.entityId,
        code: input.code,
        name: input.name,
        contactEmail: input.contactEmail,
        contactPhone: input.contactPhone,
        accountCode: input.accountCode ?? '4011',
      },
    });
  }

  listSuppliers(tenantId: string, entityId: string) {
    return this.prisma.supplier.findMany({
      where: { tenantId, entityId },
      orderBy: { code: 'asc' },
    });
  }

  async createInvoice(tenantId: string, input: CreateInvoiceInput) {
    const totalHT = this.round2(input.lines.reduce((s, l) => s + l.amount, 0));
    if (totalHT <= 0) throw new BadRequestException('Montant de facture invalide');
    return this.prisma.purchaseInvoice.create({
      data: {
        tenantId,
        entityId: input.entityId,
        supplierId: input.supplierId,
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
    return this.prisma.purchaseInvoice.findMany({
      where: { tenantId, entityId, ...(status ? { status } : {}) },
      include: { supplier: { select: { code: true, name: true } }, lines: true },
      orderBy: { invoiceDate: 'desc' },
    });
  }

  async validateInvoice(tenantId: string, userId: string, invoiceId: string) {
    const invoice = await this.getInvoice(tenantId, invoiceId);
    if (invoice.status !== 'DRAFT') {
      throw new BadRequestException('Facture déjà validée');
    }
    const invoiceDate = new Date(invoice.invoiceDate);
    const fiscalYearId = await this.fiscalYearForDate(tenantId, invoice.entityId, invoiceDate);
    const periodId = await this.periodIdFor(tenantId, fiscalYearId, invoiceDate);
    const lineCodes = [...new Set(invoice.lines.map((l) => l.accountCode))];
    const supplier = await this.prisma.supplier.findFirst({
      where: { tenantId, id: invoice.supplierId },
    });
    if (!supplier) throw new NotFoundException('Fournisseur introuvable');
    const codes = [...lineCodes, supplier.accountCode];
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId: invoice.entityId, code: { in: codes } },
      select: { id: true, code: true },
    });
    const byCode = new Map(accounts.map((a) => [a.code, a.id]));
    for (const code of codes) {
      if (!byCode.has(code)) throw new NotFoundException(`Compte ${code} manquant`);
    }
    const journal = await this.prisma.journal.findFirst({
      where: { tenantId, entityId: invoice.entityId, code: 'ACH' },
    });
    if (!journal) throw new NotFoundException('Journal ACH manquant');
    const entry = await this.prisma.entry.create({
      data: {
        tenantId,
        entityId: invoice.entityId,
        fiscalYearId,
        periodId,
        journalId: journal.id,
        entryDate: invoiceDate,
        description: `Facture fournisseur ${invoice.invoiceNumber} — ${supplier.name}`,
        reference: invoice.invoiceNumber,
        status: 'VALIDATED',
        createdByUserId: userId,
        validatedAt: new Date(),
        validatedByUserId: userId,
        lines: {
          create: [
            ...invoice.lines.map((l) => ({
              tenantId,
              accountId: byCode.get(l.accountCode)!,
              label: l.label,
              debit: this.round2(l.amount),
              credit: 0,
            })),
            {
              tenantId,
              accountId: byCode.get(supplier.accountCode)!,
              label: `Facture ${invoice.invoiceNumber}`,
              debit: 0,
              credit: Number(invoice.totalTTC),
            },
          ],
        },
      },
    });
    return this.prisma.purchaseInvoice.update({
      where: { id: invoice.id },
      data: { status: 'VALIDATED', entryId: entry.id },
    });
  }

  async payInvoice(tenantId: string, userId: string, invoiceId: string, input: PayInvoiceInput) {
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
    const supplier = await this.prisma.supplier.findFirst({
      where: { tenantId, id: invoice.supplierId },
    });
    if (!supplier) throw new NotFoundException('Fournisseur introuvable');
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId: invoice.entityId, code: { in: [supplier.accountCode, input.paymentAccountCode] } },
      select: { id: true, code: true },
    });
    const byCode = new Map(accounts.map((a) => [a.code, a.id]));
    for (const code of [supplier.accountCode, input.paymentAccountCode]) {
      if (!byCode.has(code)) throw new NotFoundException(`Compte ${code} manquant`);
    }
    const journal = await this.prisma.journal.findFirst({
      where: { tenantId, entityId: invoice.entityId, code: 'BQ' },
    });
    if (!journal) throw new NotFoundException('Journal BQ manquant');
    await this.prisma.entry.create({
      data: {
        tenantId,
        entityId: invoice.entityId,
        fiscalYearId,
        periodId,
        journalId: journal.id,
        entryDate: paymentDate,
        description: `Règlement facture ${invoice.invoiceNumber} — ${supplier.name}`,
        reference: invoice.invoiceNumber,
        status: 'VALIDATED',
        createdByUserId: userId,
        validatedAt: new Date(),
        validatedByUserId: userId,
        lines: {
          create: [
            { tenantId, accountId: byCode.get(supplier.accountCode)!, label: `Règlement ${invoice.invoiceNumber}`, debit: this.round2(input.amount), credit: 0 },
            { tenantId, accountId: byCode.get(input.paymentAccountCode)!, label: `Règlement ${invoice.invoiceNumber}`, debit: 0, credit: this.round2(input.amount) },
          ],
        },
      },
    });
    const paidAmount = this.round2(Number(invoice.paidAmount) + input.amount);
    return this.prisma.purchaseInvoice.update({
      where: { id: invoice.id },
      data: {
        paidAmount,
        paidAt: paidAmount >= Number(invoice.totalTTC) ? paymentDate : null,
        status: paidAmount >= Number(invoice.totalTTC) ? 'PAID' : 'VALIDATED',
      },
    });
  }

  async agingReport(tenantId: string, entityId: string, asOf: string) {
    const asOfDate = new Date(asOf);
    const invoices = await this.prisma.purchaseInvoice.findMany({
      where: { tenantId, entityId, status: { in: ['VALIDATED', 'PAID'] } },
      include: { supplier: { select: { code: true, name: true } } },
      orderBy: { invoiceDate: 'asc' },
    });
    const bySupplier = new Map<string, SupplierBalance>();
    for (const invoice of invoices) {
      const due = this.round2(Number(invoice.totalTTC) - Number(invoice.paidAmount));
      if (due <= 0.009) continue;
      const key = invoice.supplierId;
      let row = bySupplier.get(key);
      if (!row) {
        row = { supplierId: key, supplierCode: invoice.supplier.code, supplierName: invoice.supplier.name, totalDue: 0, buckets: [] };
        bySupplier.set(key, row);
      }
      const bucket = this.bucketFor(invoice.dueDate ?? new Date(invoice.invoiceDate), asOfDate);
      let b = row.buckets.find((x) => x.bucket === bucket);
      if (!b) {
        b = { bucket, amount: 0, count: 0 };
        row.buckets.push(b);
      }
      b.amount = this.round2(b.amount + due);
      b.count += 1;
      row.totalDue = this.round2(row.totalDue + due);
    }
    const rows = [...bySupplier.values()].sort((a, b) => b.totalDue - a.totalDue);
    return { asOf, totalDue: this.round2(rows.reduce((s, r) => s + r.totalDue, 0)), suppliers: rows };
  }

  private bucketFor(dueDate: Date, asOf: Date): AgingBucket['bucket'] {
    const days = Math.floor((asOf.getTime() - dueDate.getTime()) / 86400000);
    if (days <= 0) return 'NON_ECHU';
    if (days <= 30) return '1_30';
    if (days <= 60) return '31_60';
    if (days <= 90) return '61_90';
    return 'PLUS_90';
  }

  private async getInvoice(tenantId: string, invoiceId: string) {
    const invoice = await this.prisma.purchaseInvoice.findFirst({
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
