import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateAssetInput {
  entityId: string;
  code: string;
  label: string;
  accountCode: string;
  category?: string;
  acquisitionDate: string;
  amount: number;
  usefulLifeYears?: number;
  donorId?: string;
  projectId?: string;
  postAcquisition?: boolean;
  paymentAccountCode?: string;
}

export interface ScheduleRow {
  year: number;
  startDate: string;
  endDate: string;
  baseAmount: number;
  amortization: number;
  cumulative: number;
  netValue: number;
}

interface PostingLine {
  accountId: string;
  label: string;
  debit: number;
  credit: number;
}

@Injectable()
export class ImmobilisationsService {
  constructor(private readonly prisma: PrismaService) {}

  async createAsset(tenantId: string, userId: string, input: CreateAssetInput) {
    const asset = await this.prisma.fixedAsset.create({
      data: {
        tenantId,
        entityId: input.entityId,
        code: input.code,
        label: input.label,
        accountCode: input.accountCode,
        category: input.category ?? 'MATERIEL',
        acquisitionDate: new Date(input.acquisitionDate),
        amount: input.amount,
        usefulLifeYears: input.usefulLifeYears ?? 5,
        donorId: input.donorId,
        projectId: input.projectId,
      },
    });
    if (input.postAcquisition) {
      const entryId = await this.postAcquisitionEntry(
        tenantId,
        userId,
        asset,
        input.paymentAccountCode ?? '4011',
      );
      return { asset, acquisitionEntryId: entryId };
    }
    return { asset, acquisitionEntryId: null };
  }

  private async postAcquisitionEntry(
    tenantId: string,
    userId: string,
    asset: {
      id: string;
      code: string;
      entityId: string;
      accountCode: string;
      label: string;
      amount: unknown;
      acquisitionDate: Date;
      projectId: string | null;
    },
    paymentAccountCode: string,
  ) {
    const amount = Number(asset.amount);
    const fiscalYearId = await this.fiscalYearForDate(tenantId, asset.entityId, asset.acquisitionDate);
    const periodId = await this.periodIdFor(tenantId, fiscalYearId, asset.acquisitionDate);
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId: asset.entityId, code: { in: [asset.accountCode, paymentAccountCode] } },
      select: { id: true, code: true },
    });
    const byCode = new Map(accounts.map((a) => [a.code, a.id]));
    const journal = await this.prisma.journal.findFirst({
      where: { tenantId, entityId: asset.entityId, code: 'OD' },
    });
    if (!journal) throw new NotFoundException('Journal OD manquant');
    const entry = await this.prisma.entry.create({
      data: {
        tenantId,
        entityId: asset.entityId,
        fiscalYearId,
        periodId,
        journalId: journal.id,
        entryDate: asset.acquisitionDate,
        description: `Acquisition immobilisation ${asset.code} — ${asset.label}`,
        status: 'VALIDATED',
        createdByUserId: userId,
        validatedAt: new Date(),
        validatedByUserId: userId,
        projectId: asset.projectId,
        lines: {
          create: [
            { tenantId, accountId: byCode.get(asset.accountCode)!, label: asset.label, debit: amount, credit: 0 },
            { tenantId, accountId: byCode.get(paymentAccountCode)!, label: `Facture ${asset.code}`, debit: 0, credit: amount },
          ],
        },
      },
    });
    return entry.id;
  }

  async listAssets(tenantId: string, entityId: string) {
    return this.prisma.fixedAsset.findMany({
      where: { tenantId, entityId },
      orderBy: { acquisitionDate: 'desc' },
    });
  }

  async amortizationPlan(tenantId: string, assetId: string): Promise<ScheduleRow[]> {
    const asset = await this.getAsset(tenantId, assetId);
    const entity = await this.prisma.entity.findFirst({ where: { id: asset.entityId } });
    if (!entity) throw new NotFoundException('Entité introuvable');
    if (entity.type === 'ONG_PROJET') {
      return [];
    }
    const rows: ScheduleRow[] = [];
    const amount = Number(asset.amount);
    let cumulative = 0;
    const start = new Date(asset.acquisitionDate);
    const fiscalEndMonth = entity.fiscalYearEndMonth ?? 12;
    for (let i = 0; i <= asset.usefulLifeYears; i++) {
      const rowStart =
        i === 0
          ? start
          : new Date(Date.UTC(start.getUTCFullYear() + i, fiscalEndMonth === 12 ? 0 : fiscalEndMonth, 1));
      const rowEnd = new Date(Date.UTC(start.getUTCFullYear() + i, fiscalEndMonth, 0));
      if (rowEnd < rowStart) break;
      const months = this.monthsBetween(rowStart, rowEnd, start);
      if (months <= 0) break;
      const amortization = Math.min(
        this.round2((amount * months) / (asset.usefulLifeYears * 12)),
        this.round2(amount - cumulative),
      );
      if (amortization <= 0) break;
      cumulative = this.round2(cumulative + amortization);
      rows.push({
        year: rowStart.getUTCFullYear(),
        startDate: rowStart.toISOString().slice(0, 10),
        endDate: rowEnd.toISOString().slice(0, 10),
        baseAmount: amount,
        amortization,
        cumulative,
        netValue: this.round2(amount - cumulative),
      });
      if (cumulative >= amount) break;
    }
    return rows;
  }

  private monthsBetween(rowStart: Date, rowEnd: Date, acquisition: Date): number {
    const fromMonth = rowStart.getUTCFullYear() * 12 + rowStart.getUTCMonth();
    const toMonth = rowEnd.getUTCFullYear() * 12 + rowEnd.getUTCMonth();
    let months = toMonth - fromMonth + 1;
    if (rowStart.getTime() === acquisition.getTime() && acquisition.getUTCDate() > 15) {
      months -= 1;
    }
    return months;
  }

  private async amortAccountCodeFor(tenantId: string, entityId: string, assetCode: string): Promise<string | null> {
    const candidates: string[] = [];
    let code = `28${assetCode.slice(1)}`;
    while (code.length >= 2) {
      candidates.push(code);
      code = code.slice(0, -1);
    }
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId, code: { in: candidates } },
      select: { code: true },
    });
    const existing = new Set(accounts.map((a) => a.code));
    return candidates.find((c) => existing.has(c)) ?? null;
  }

  async runAmortizations(tenantId: string, userId: string, fiscalYearId: string) {
    const fiscalYear = await this.prisma.fiscalYear.findFirst({ where: { tenantId, id: fiscalYearId } });
    if (!fiscalYear) throw new NotFoundException('Exercice introuvable');
    const entity = await this.prisma.entity.findFirst({ where: { id: fiscalYear.entityId } });
    if (!entity) throw new NotFoundException('Entité introuvable');
    if (entity.type === 'ONG_PROJET') {
      throw new NotFoundException(
        'Les projets de développement ne pratiquent pas d’amortissement (tableau emplois-ressources)',
      );
    }
    const assets = await this.prisma.fixedAsset.findMany({
      where: {
        tenantId,
        entityId: fiscalYear.entityId,
        status: 'IN_SERVICE',
        acquisitionDate: { lte: fiscalYear.endDate },
      },
    });
    const results: Array<{ assetCode: string; amount: number }> = [];
    const lines = new Map<string, PostingLine>();
    for (const asset of assets) {
      const already = await this.prisma.amortizationEntry.findUnique({
        where: { tenantId_fiscalYearId_assetId: { tenantId, fiscalYearId, assetId: asset.id } },
      });
      if (already) continue;
      const plan = await this.amortizationPlan(tenantId, asset.id);
      const row = plan.find((r) => r.year === fiscalYear.endDate.getUTCFullYear());
      if (!row || row.amortization <= 0) continue;
      const amortAccountCode = await this.amortAccountCodeFor(tenantId, fiscalYear.entityId, asset.accountCode);
      const [dotationAccount] = await this.prisma.account.findMany({
        where: { tenantId, entityId: fiscalYear.entityId, code: '681' },
        select: { id: true },
      });
      const [amortAccount] = amortAccountCode
        ? await this.prisma.account.findMany({
            where: { tenantId, entityId: fiscalYear.entityId, code: amortAccountCode },
            select: { id: true },
          })
        : [];
      if (!dotationAccount || !amortAccountCode || !amortAccount) {
        throw new NotFoundException(`Comptes manquants pour ${asset.code} (${amortAccountCode} / 681)`);
      }
      const debit = lines.get('681') ?? { accountId: dotationAccount.id, label: 'Dotations aux amortissements de l’exercice', debit: 0, credit: 0 };
      debit.debit = this.round2(debit.debit + row.amortization);
      lines.set('681', debit);
      const credit = lines.get(amortAccountCode) ?? { accountId: amortAccount.id, label: `Amortissements ${asset.accountCode}`, debit: 0, credit: 0 };
      credit.credit = this.round2(credit.credit + row.amortization);
      lines.set(amortAccountCode, credit);
      await this.prisma.amortizationEntry.create({
        data: { tenantId, entityId: fiscalYear.entityId, fiscalYearId, assetId: asset.id, amount: row.amortization },
      });
      results.push({ assetCode: asset.code, amount: row.amortization });
    }
    if (!lines.size) {
      return { entryId: null, results };
    }
    const journal = await this.prisma.journal.findFirst({ where: { tenantId, entityId: fiscalYear.entityId, code: 'OD' } });
    if (!journal) throw new NotFoundException('Journal OD manquant');
    const entry = await this.prisma.entry.create({
      data: {
        tenantId,
        entityId: fiscalYear.entityId,
        fiscalYearId,
        periodId: await this.periodIdFor(tenantId, fiscalYearId, fiscalYear.endDate),
        journalId: journal.id,
        entryDate: fiscalYear.endDate,
        description: `[CLÔTURE] Dotations aux amortissements ${fiscalYear.code}`,
        status: 'VALIDATED',
        createdByUserId: userId,
        validatedAt: new Date(),
        validatedByUserId: userId,
        lines: { create: [...lines.values()].map((l) => ({ tenantId, ...l })) },
      },
    });
    await this.prisma.amortizationEntry.updateMany({
      where: { tenantId, fiscalYearId, entryId: null },
      data: { entryId: entry.id },
    });
    return { entryId: entry.id, results };
  }

  async dispose(
    tenantId: string,
    userId: string,
    assetId: string,
    input: { disposalDate: string; disposalAmount: number; paymentAccountCode: string },
  ) {
    const asset = await this.getAsset(tenantId, assetId);
    if (asset.status !== 'IN_SERVICE') {
      throw new NotFoundException('Immobilisation déjà sortie');
    }
    const entity = await this.prisma.entity.findFirst({ where: { id: asset.entityId } });
    if (!entity) throw new NotFoundException('Entité introuvable');
    if (entity.type === 'ONG_PROJET') {
      throw new NotFoundException('Cession non supportée pour les projets de développement dans ce module');
    }
    const disposalDate = new Date(input.disposalDate);
    const fiscalYearId = await this.fiscalYearForDate(tenantId, asset.entityId, disposalDate);
    const plan = await this.amortizationPlan(tenantId, asset.id);
    const amount = Number(asset.amount);
    let cumulative = 0;
    for (const row of plan) {
      if (new Date(row.endDate) < disposalDate) {
        cumulative = row.cumulative;
        continue;
      }
      if (new Date(row.startDate) <= disposalDate) {
        const months = this.monthsBetween(new Date(row.startDate), disposalDate, new Date(asset.acquisitionDate));
        if (months > 0) {
          cumulative = this.round2(Math.min(cumulative + (amount * months) / (asset.usefulLifeYears * 12), amount));
        }
      }
      break;
    }
    const netValue = this.round2(amount - Math.min(cumulative, amount));
    const amortAccountCode = await this.amortAccountCodeFor(tenantId, asset.entityId, asset.accountCode);
    const codes = [asset.accountCode, '81', '82', input.paymentAccountCode];
    if (amortAccountCode) codes.push(amortAccountCode);
    const accounts = await this.prisma.account.findMany({      where: { tenantId, entityId: asset.entityId, code: { in: codes } },
      select: { id: true, code: true },
    });
    const byCode = new Map(accounts.map((a) => [a.code, a.id]));
    for (const code of codes) {
      if (!byCode.has(code)) throw new NotFoundException(`Compte ${code} manquant`);
    }
    const journal = await this.prisma.journal.findFirst({ where: { tenantId, entityId: asset.entityId, code: 'OD' } });
    if (!journal) throw new NotFoundException('Journal OD manquant');
    const entryLines: PostingLine[] = [
      { accountId: byCode.get(input.paymentAccountCode)!, label: `Prix de cession ${asset.code}`, debit: input.disposalAmount, credit: 0 },
      { accountId: byCode.get('82')!, label: `Produit de cession ${asset.code}`, debit: 0, credit: input.disposalAmount },
    ];
    if (cumulative > 0) {
      if (!amortAccountCode) throw new NotFoundException(`Compte d'amortissement manquant pour ${asset.accountCode}`);
      entryLines.push({ accountId: byCode.get(amortAccountCode)!, label: `Amortissements cumulés ${asset.code}`, debit: cumulative, credit: 0 });
    }
    if (netValue > 0) {
      entryLines.push({ accountId: byCode.get('81')!, label: `Valeur nette comptable ${asset.code}`, debit: netValue, credit: 0 });
    }
    entryLines.push({ accountId: byCode.get(asset.accountCode)!, label: `Sortie ${asset.code}`, debit: 0, credit: amount });
    const entry = await this.prisma.entry.create({
      data: {
        tenantId,
        entityId: asset.entityId,
        fiscalYearId,
        periodId: await this.periodIdFor(tenantId, fiscalYearId, disposalDate),
        journalId: journal.id,
        entryDate: disposalDate,
        description: `[CESSION] ${asset.code} — ${asset.label}`,
        status: 'VALIDATED',
        createdByUserId: userId,
        validatedAt: new Date(),
        validatedByUserId: userId,
        lines: { create: entryLines.map((l) => ({ tenantId, ...l })) },
      },
    });
    await this.prisma.fixedAsset.update({
      where: { id: assetId },
      data: { status: 'DISPOSED', disposalDate, disposalAmount: input.disposalAmount },
    });
    return { entryId: entry.id, netValue, cumulativeAmortization: cumulative };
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

  private async getAsset(tenantId: string, assetId: string) {
    const asset = await this.prisma.fixedAsset.findFirst({ where: { tenantId, id: assetId } });
    if (!asset) throw new NotFoundException('Immobilisation introuvable');
    return asset;
  }

  private round2(value: number): number {
    return Math.round(value * 100) / 100;
  }
}
