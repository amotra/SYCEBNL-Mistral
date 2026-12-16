import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { FiscalYearStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateFiscalYearInput {
  entityId: string;
  code: string;
  startDate: string;
  endDate: string;
}

@Injectable()
export class FiscalYearsService {
  constructor(private readonly prisma: PrismaService) {}

  async createFiscalYear(tenantId: string, input: CreateFiscalYearInput) {
    const startDate = new Date(input.startDate);
    const endDate = new Date(input.endDate);
    if (startDate >= endDate) {
      throw new BadRequestException('La date de fin doit suivre la date de début');
    }
    const previous = await this.prisma.fiscalYear.findFirst({
      where: { tenantId, entityId: input.entityId },
      orderBy: { startDate: 'desc' },
    });
    if (
      previous &&
      previous.status !== FiscalYearStatus.CLOSED &&
      startDate > previous.startDate
    ) {
      throw new BadRequestException(
        `L'exercice précédent ${previous.code} doit être clôturé avant d'ouvrir ${input.code}`,
      );
    }
    const fiscalYear = await this.prisma.fiscalYear.create({
      data: {
        tenantId,
        entityId: input.entityId,
        code: input.code,
        startDate,
        endDate,
        previousFiscalYearId: previous?.status === 'CLOSED' ? previous.id : null,
      },
    });
    await this.openMonthlyPeriods(fiscalYear.id, startDate, endDate);
    return this.getFiscalYear(tenantId, fiscalYear.id);
  }

  private async openMonthlyPeriods(
    fiscalYearId: string,
    startDate: Date,
    endDate: Date,
  ) {
    const periods: Array<{ fiscalYearId: string; startDate: Date; endDate: Date }> = [];
    let cursor = new Date(Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth(), 1));
    while (cursor < endDate) {
      const periodStart = cursor < startDate ? startDate : new Date(cursor);
      const periodEnd = new Date(
        Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1, 0, 23, 59, 59),
      );
      periods.push({
        fiscalYearId,
        startDate: periodStart,
        endDate: periodEnd < endDate ? periodEnd : endDate,
      });
      cursor = new Date(
        Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1, 1),
      );
    }
    await this.prisma.period.createMany({ data: periods });
  }

  async listFiscalYears(tenantId: string, entityId: string) {
    return this.prisma.fiscalYear.findMany({
      where: { tenantId, entityId },
      orderBy: { startDate: 'desc' },
      include: { periods: { orderBy: { startDate: 'asc' } } },
    });
  }

  async getFiscalYear(tenantId: string, fiscalYearId: string) {
    const fiscalYear = await this.prisma.fiscalYear.findFirst({
      where: { tenantId, id: fiscalYearId },
      include: { periods: { orderBy: { startDate: 'asc' } } },
    });
    if (!fiscalYear) {
      throw new NotFoundException('Exercice introuvable');
    }
    return fiscalYear;
  }

  async closePeriod(tenantId: string, periodId: string) {
    const period = await this.prisma.period.findFirst({
      where: { id: periodId, fiscalYear: { tenantId } },
    });
    if (!period) {
      throw new NotFoundException('Période introuvable');
    }
    const drafts = await this.prisma.entry.count({
      where: { tenantId, periodId, status: 'DRAFT' },
    });
    if (drafts > 0) {
      throw new BadRequestException(
        `${drafts} brouillon(s) restant(s) : validez ou annulez avant la fermeture`,
      );
    }
    return this.prisma.period.update({
      where: { id: periodId },
      data: { status: 'CLOSED', closedAt: new Date() },
    });
  }

  async reopenPeriod(tenantId: string, periodId: string) {
    const period = await this.prisma.period.findFirst({
      where: { id: periodId, fiscalYear: { tenantId } },
      include: { fiscalYear: true },
    });
    if (!period) {
      throw new NotFoundException('Période introuvable');
    }
    if (period.fiscalYear.status === 'CLOSED') {
      throw new BadRequestException(
        'Exercice clôturé : seule une écriture extra-comptable (extra-clôture) est admise, tracée au journal d' + "'audit",
      );
    }
    return this.prisma.period.update({
      where: { id: periodId },
      data: { status: 'OPEN', closedAt: null },
    });
  }
}
