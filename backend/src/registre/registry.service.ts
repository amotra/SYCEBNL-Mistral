import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export const REGISTRY_ENTRY_TYPES = [
  'MEMBRE',
  'RESOLUTION',
  'DON',
  'COTISATION',
  'SANCTION',
  'INSCRIPTION',
  'CONVENTION',
  'AUTRE',
] as const;

export type RegistryEntryType = (typeof REGISTRY_ENTRY_TYPES)[number];

export interface CreateRegistryEntryInput {
  entityId: string;
  type: RegistryEntryType;
  reference: string;
  entryDate: string;
  title: string;
  description?: string;
  person?: string;
  amount?: number;
  documentRef?: string;
}

export interface RegistryEntryFilter {
  entityId: string;
  type?: RegistryEntryType;
  from?: string;
  to?: string;
}

@Injectable()
export class RegistryService {
  constructor(private readonly prisma: PrismaService) {}

  async createEntry(tenantId: string, userId: string, input: CreateRegistryEntryInput) {
    if (!REGISTRY_ENTRY_TYPES.includes(input.type)) {
      throw new BadRequestException(`Type de mention invalide (${input.type})`);
    }
    const entity = await this.prisma.entity.findFirst({
      where: { tenantId, id: input.entityId },
    });
    if (!entity) throw new NotFoundException('Entité introuvable');
    return this.prisma.registryEntry.create({
      data: {
        tenantId,
        entityId: input.entityId,
        type: input.type,
        reference: input.reference,
        entryDate: new Date(input.entryDate),
        title: input.title,
        description: input.description,
        person: input.person,
        amount: input.amount,
        documentRef: input.documentRef,
        createdByUserId: userId,
      },
    });
  }

  listEntries(tenantId: string, filter: RegistryEntryFilter) {
    return this.prisma.registryEntry.findMany({
      where: {
        tenantId,
        entityId: filter.entityId,
        ...(filter.type ? { type: filter.type } : {}),
        ...(filter.from || filter.to
          ? {
              entryDate: {
                ...(filter.from ? { gte: new Date(filter.from) } : {}),
                ...(filter.to ? { lte: new Date(filter.to) } : {}),
              },
            }
          : {}),
      },
      orderBy: { entryDate: 'asc' },
    });
  }

  async updateEntry(
    tenantId: string,
    userId: string,
    id: string,
    input: Partial<CreateRegistryEntryInput>,
  ) {
    const entry = await this.prisma.registryEntry.findFirst({ where: { tenantId, id } });
    if (!entry) throw new NotFoundException('Mention de registre introuvable');
    return this.prisma.registryEntry.update({
      where: { id: entry.id },
      data: {
        ...(input.type ? { type: input.type } : {}),
        ...(input.reference ? { reference: input.reference } : {}),
        ...(input.entryDate ? { entryDate: new Date(input.entryDate) } : {}),
        ...(input.title ? { title: input.title } : {}),
        ...(input.description !== undefined ? { description: input.description } : {}),
        ...(input.person !== undefined ? { person: input.person } : {}),
        ...(input.amount !== undefined ? { amount: input.amount } : {}),
        ...(input.documentRef !== undefined ? { documentRef: input.documentRef } : {}),
      },
    });
  }

  async deleteEntry(tenantId: string, id: string) {
    const entry = await this.prisma.registryEntry.findFirst({ where: { tenantId, id } });
    if (!entry) throw new NotFoundException('Mention de registre introuvable');
    await this.prisma.registryEntry.delete({ where: { id: entry.id } });
    return { deleted: true };
  }

  async exportCsv(tenantId: string, filter: RegistryEntryFilter): Promise<string> {
    const entries = await this.listEntries(tenantId, filter);
    const escape = (value: unknown): string => {
      const s = value === null || value === undefined ? '' : String(value);
      return /[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const header = 'reference;date;type;titre;personne;montant;document;description';
    const lines = entries.map((e) =>
      [
        e.reference,
        e.entryDate.toISOString().slice(0, 10),
        e.type,
        e.title,
        e.person,
        e.amount ?? '',
        e.documentRef,
        e.description,
      ]
        .map(escape)
        .join(';'),
    );
    return `\uFEFF${header}\n${lines.join('\n')}\n`;
  }
}
