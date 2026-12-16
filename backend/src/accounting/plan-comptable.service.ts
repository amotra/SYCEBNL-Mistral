import { Injectable, Logger } from '@nestjs/common';
import { PLAN_COMPTABLE_SYCEBNL } from './data/plan-comptable-sycebnl';
import { PrismaService } from '../prisma/prisma.service';
import { statementLineFor } from './statement-mapping';

@Injectable()
export class PlanComptableService {
  private readonly logger = new Logger(PlanComptableService.name);

  constructor(private readonly prisma: PrismaService) {}

  async installPlan(tenantId: string, entityId: string): Promise<number> {
    const natureByClass: Record<
      number,
      'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE' | 'ANALYTIC'
    > = {
      1: 'LIABILITY',
      2: 'ASSET',
      3: 'ASSET',
      4: 'LIABILITY',
      5: 'ASSET',
      6: 'EXPENSE',
      7: 'REVENUE',
      8: 'EXPENSE',
      9: 'ANALYTIC',
    };
    const data = PLAN_COMPTABLE_SYCEBNL.map((account) => ({
      tenantId,
      entityId,
      code: account.code,
      label: account.label,
      class: account.class,
      nature: natureByClass[account.class],
      statement: statementLineFor(account.code),
      isSystem: true,
    }));
    const inserted = await this.prisma.account.createMany({
      data,
      skipDuplicates: true,
    });
    this.logger.log(
      `Plan comptable SYCEBNL installé : ${inserted.count} comptes pour l'entité ${entityId}`,
    );
    return inserted.count;
  }

  async listAccounts(tenantId: string, entityId: string, classFilter?: number) {
    return this.prisma.account.findMany({
      where: {
        tenantId,
        entityId,
        isActive: true,
        ...(classFilter !== undefined ? { class: classFilter } : {}),
      },
      orderBy: { code: 'asc' },
    });
  }

  async searchAccounts(tenantId: string, entityId: string, query: string) {
    return this.prisma.account.findMany({
      where: {
        tenantId,
        entityId,
        isActive: true,
        OR: [
          { code: { startsWith: query } },
          { label: { contains: query, mode: 'insensitive' } },
        ],
      },
      orderBy: { code: 'asc' },
      take: 30,
    });
  }
}
