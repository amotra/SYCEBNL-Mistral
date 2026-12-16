import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateStockItemInput {
  entityId: string;
  code: string;
  label: string;
  stockAccountCode: string;
  unit?: string;
  donorId?: string;
  projectId?: string;
}

export interface StockInInput {
  itemId: string;
  quantity: number;
  unitCost: number;
  movementDate: string;
  reason: 'ACHAT' | 'DON';
  counterparty?: string;
  paymentAccountCode?: string;
}

export interface StockOutInput {
  itemId: string;
  quantity: number;
  movementDate: string;
  reason: 'DISTRIBUTION' | 'CONSOMMATION';
  counterparty?: string;
}

export interface StockMovementResult {
  movementId: string;
  entryId: string | null;
  itemCode: string;
  quantity: number;
  unitCost: number;
  totalValue: number;
  stockQuantity: number;
  stockUnitCost: number;
}

const OUT_CHARGE_ACCOUNTS: Record<string, string> = {
  '31': '6031',
  '32': '6032',
  '33': '6034',
  '34': '6035',
};

@Injectable()
export class StocksService {
  constructor(private readonly prisma: PrismaService) {}

  async createItem(tenantId: string, input: CreateStockItemInput) {
    return this.prisma.stockItem.create({
      data: {
        tenantId,
        entityId: input.entityId,
        code: input.code,
        label: input.label,
        stockAccountCode: input.stockAccountCode,
        unit: input.unit ?? 'U',
        donorId: input.donorId,
        projectId: input.projectId,
      },
    });
  }

  listItems(tenantId: string, entityId: string) {
    return this.prisma.stockItem.findMany({
      where: { tenantId, entityId },
      orderBy: { code: 'asc' },
    });
  }

  listMovements(tenantId: string, entityId: string, itemId?: string) {
    return this.prisma.stockMovement.findMany({
      where: { tenantId, entityId, ...(itemId ? { itemId } : {}) },
      include: { item: { select: { code: true, label: true, stockAccountCode: true, unit: true } } },
      orderBy: { movementDate: 'desc' },
    });
  }

  async stockIn(tenantId: string, userId: string, input: StockInInput): Promise<StockMovementResult> {
    const item = await this.getItem(tenantId, input.itemId);
    if (input.quantity <= 0 || input.unitCost < 0) throw new BadRequestException('Quantité ou coût invalide');
    const movementDate = new Date(input.movementDate);
    const fiscalYearId = await this.fiscalYearForDate(tenantId, item.entityId, movementDate);
    const periodId = await this.periodIdFor(tenantId, fiscalYearId, movementDate);
    const totalValue = this.round2(input.quantity * input.unitCost);

    const isDon = input.reason === 'DON';
    if (!isDon && !input.paymentAccountCode) {
      throw new BadRequestException('Compte de règlement requis pour un achat (4011, 521 ou 571)');
    }
    const creditAccountCode = isDon ? '7542' : input.paymentAccountCode!;
    const debitAccountCode = item.stockAccountCode;
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId: item.entityId, code: { in: [debitAccountCode, creditAccountCode, item.stockAccountCode] } },
      select: { id: true, code: true },
    });
    const byCode = new Map(accounts.map((a) => [a.code, a.id]));
    for (const code of [debitAccountCode, creditAccountCode]) {
      if (!byCode.has(code)) throw new NotFoundException(`Compte ${code} manquant`);
    }
    const journalCode = isDon ? 'OD' : (input.paymentAccountCode === '571' ? 'CA' : (input.paymentAccountCode === '4011' ? 'ACH' : 'BQ'));
    const journal = await this.prisma.journal.findFirst({
      where: { tenantId, entityId: item.entityId, code: journalCode },
    });
    if (!journal) throw new NotFoundException(`Journal ${journalCode} manquant`);
    const entry = await this.prisma.entry.create({
      data: {
        tenantId,
        entityId: item.entityId,
        fiscalYearId,
        periodId,
        journalId: journal.id,
        entryDate: movementDate,
        description: isDon
          ? `Don en nature reçu — ${item.code} ${item.label}`
          : `Entrée en stock — ${item.code} ${item.label}`,
        reference: input.counterparty,
        status: 'VALIDATED',
        createdByUserId: userId,
        validatedAt: new Date(),
        validatedByUserId: userId,
        projectId: item.projectId,
        donorId: item.donorId,
        lines: {
          create: [
            { tenantId, accountId: byCode.get(debitAccountCode)!, label: `${item.code} ${item.label}`, debit: totalValue, credit: 0 },
            { tenantId, accountId: byCode.get(creditAccountCode)!, label: `${item.code} ${item.label}`, debit: 0, credit: totalValue },
          ],
        },
      },
    });

    const oldQty = item.quantity;
    const oldCost = item.unitCost;
    const newQty = this.round2(oldQty + input.quantity);
    const newCost = newQty > 0 ? this.round2((oldQty * oldCost + input.quantity * input.unitCost) / newQty) : input.unitCost;
    const updated = await this.prisma.stockItem.update({
      where: { id: item.id },
      data: { quantity: newQty, unitCost: newCost },
    });
    const movement = await this.prisma.stockMovement.create({
      data: {
        tenantId,
        entityId: item.entityId,
        itemId: item.id,
        type: 'IN',
        reason: input.reason,
        quantity: input.quantity,
        unitCost: input.unitCost,
        totalValue,
        movementDate,
        counterparty: input.counterparty,
        entryId: entry.id,
      },
    });
    return {
      movementId: movement.id,
      entryId: entry.id,
      itemCode: updated.code,
      quantity: input.quantity,
      unitCost: input.unitCost,
      totalValue,
      stockQuantity: updated.quantity,
      stockUnitCost: updated.unitCost,
    };
  }

  async stockOut(tenantId: string, userId: string, input: StockOutInput): Promise<StockMovementResult> {
    const item = await this.getItem(tenantId, input.itemId);
    if (input.quantity <= 0) throw new BadRequestException('Quantité invalide');
    if (input.quantity > item.quantity + 1e-9) {
      throw new BadRequestException(`Stock insuffisant : disponible ${item.quantity} ${item.unit}`);
    }
    const movementDate = new Date(input.movementDate);
    const fiscalYearId = await this.fiscalYearForDate(tenantId, item.entityId, movementDate);
    const periodId = await this.periodIdFor(tenantId, fiscalYearId, movementDate);
    const unitCost = item.unitCost;
    const totalValue = this.round2(input.quantity * unitCost);
    const stockRoot = item.stockAccountCode.slice(0, 2);
    const chargeAccountCode = OUT_CHARGE_ACCOUNTS[stockRoot];
    if (!chargeAccountCode) throw new NotFoundException(`Aucun compte de variation pour le stock ${item.stockAccountCode}`);
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId: item.entityId, code: { in: [chargeAccountCode, item.stockAccountCode] } },
      select: { id: true, code: true },
    });
    const byCode = new Map(accounts.map((a) => [a.code, a.id]));
    for (const code of [chargeAccountCode, item.stockAccountCode]) {
      if (!byCode.has(code)) throw new NotFoundException(`Compte ${code} manquant`);
    }
    const journal = await this.prisma.journal.findFirst({
      where: { tenantId, entityId: item.entityId, code: 'OD' },
    });
    if (!journal) throw new NotFoundException('Journal OD manquant');
    const entry = await this.prisma.entry.create({
      data: {
        tenantId,
        entityId: item.entityId,
        fiscalYearId,
        periodId,
        journalId: journal.id,
        entryDate: movementDate,
        description: `${input.reason === 'DISTRIBUTION' ? 'Distribution' : 'Sortie de stock'} — ${item.code} ${item.label}`,
        reference: input.counterparty,
        status: 'VALIDATED',
        createdByUserId: userId,
        validatedAt: new Date(),
        validatedByUserId: userId,
        projectId: item.projectId,
        donorId: item.donorId,
        lines: {
          create: [
            { tenantId, accountId: byCode.get(chargeAccountCode)!, label: `${item.code} ${item.label}`, debit: totalValue, credit: 0 },
            { tenantId, accountId: byCode.get(item.stockAccountCode)!, label: `${item.code} ${item.label}`, debit: 0, credit: totalValue },
          ],
        },
      },
    });
    const updated = await this.prisma.stockItem.update({
      where: { id: item.id },
      data: { quantity: this.round2(item.quantity - input.quantity) },
    });
    const movement = await this.prisma.stockMovement.create({
      data: {
        tenantId,
        entityId: item.entityId,
        itemId: item.id,
        type: 'OUT',
        reason: input.reason,
        quantity: input.quantity,
        unitCost,
        totalValue,
        movementDate,
        counterparty: input.counterparty,
        entryId: entry.id,
      },
    });
    return {
      movementId: movement.id,
      entryId: entry.id,
      itemCode: updated.code,
      quantity: input.quantity,
      unitCost,
      totalValue,
      stockQuantity: updated.quantity,
      stockUnitCost: updated.unitCost,
    };
  }

  async stockReport(tenantId: string, entityId: string) {
    const items = await this.prisma.stockItem.findMany({
      where: { tenantId, entityId, isActive: true },
      orderBy: { stockAccountCode: 'asc' },
    });
    const byAccount = new Map<string, { quantity: number; value: number }>();
    for (const item of items) {
      const value = this.round2(item.quantity * item.unitCost);
      const row = byAccount.get(item.stockAccountCode) ?? { quantity: 0, value: 0 };
      row.quantity = this.round2(row.quantity + item.quantity);
      row.value = this.round2(row.value + value);
      byAccount.set(item.stockAccountCode, row);
    }
    return {
      totalValue: this.round2(items.reduce((s, i) => s + i.quantity * i.unitCost, 0)),
      byStockAccount: [...byAccount.entries()].map(([accountCode, row]) => ({ accountCode, ...row })),
      items: items.map((i) => ({
        id: i.id,
        code: i.code,
        label: i.label,
        stockAccountCode: i.stockAccountCode,
        unit: i.unit,
        quantity: i.quantity,
        unitCost: i.unitCost,
        value: this.round2(i.quantity * i.unitCost),
      })),
    };
  }

  private async getItem(tenantId: string, itemId: string) {
    const item = await this.prisma.stockItem.findFirst({ where: { tenantId, id: itemId } });
    if (!item) throw new NotFoundException('Article introuvable');
    return item;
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
