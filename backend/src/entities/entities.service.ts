import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PlanComptableService } from '../accounting/plan-comptable.service';
import { JournalsService } from '../accounting/journals.service';

export interface CreateEntityInput {
  name: string;
  type: 'ASSOCIATION' | 'ORDRE_PROFESSIONNEL' | 'ONG_PROJET' | 'FONDATION';
  system: 'NORMAL' | 'SMT';
  country?: string;
  city?: string;
  address?: string;
  ninea?: string;
  currency?: string;
  fiscalYearEndMonth?: number;
}

@Injectable()
export class EntitiesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly planComptable: PlanComptableService,
    private readonly journals: JournalsService,
  ) {}

  async createEntity(tenantId: string, input: CreateEntityInput) {
    const entity = await this.prisma.entity.create({
      data: {
        tenantId,
        name: input.name,
        type: input.type,
        system: input.system,
        country: input.country ?? 'CI',
        city: input.city,
        address: input.address,
        ninea: input.ninea,
        currency: input.currency ?? 'XOF',
        fiscalYearEndMonth: input.fiscalYearEndMonth ?? 12,
      },
    });
    await this.planComptable.installPlan(tenantId, entity.id);
    await this.journals.createDefaultJournals(tenantId, entity.id);
    return this.getEntity(tenantId, entity.id);
  }

  async listEntities(tenantId: string) {
    return this.prisma.entity.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getEntity(tenantId: string, entityId: string) {
    const entity = await this.prisma.entity.findFirst({
      where: { tenantId, id: entityId },
      include: { fiscalYears: { orderBy: { startDate: 'desc' } } },
    });
    if (!entity) {
      throw new NotFoundException('Entité introuvable');
    }
    return entity;
  }

  async assertEntityInTenant(tenantId: string, entityId: string) {
    const entity = await this.prisma.entity.findFirst({
      where: { tenantId, id: entityId },
      select: { id: true, system: true, type: true },
    });
    if (!entity) {
      throw new NotFoundException('Entité introuvable pour cette organisation');
    }
    return entity;
  }
}
