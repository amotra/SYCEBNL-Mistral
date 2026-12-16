import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

const DEFAULT_JOURNALS: Array<{
  code: string;
  label: string;
  type: Prisma.JournalCreateInput['type'];
}> = [
  { code: 'OD', label: 'Opérations diverses', type: 'OPERATIONS_DIVERSES' },
  { code: 'BQ', label: 'Banque', type: 'BANQUE' },
  { code: 'CA', label: 'Caisse', type: 'CAISSE' },
  { code: 'ACH', label: 'Achats', type: 'ACHATS' },
  { code: 'VTE', label: 'Ventes / cotisations', type: 'VENTES' },
  { code: 'TRE', label: 'Journal unique de trésorerie (SMT)', type: 'TRESORERIE' },
  { code: 'AN', label: 'À nouveaux (ouverture)', type: 'A_NOUVEAUX' },
];

@Injectable()
export class JournalsService {
  constructor(private readonly prisma: PrismaService) {}

  async createDefaultJournals(tenantId: string, entityId: string) {
    await this.prisma.journal.createMany({
      data: DEFAULT_JOURNALS.map((j) => ({ ...j, tenantId, entityId })),
      skipDuplicates: true,
    });
  }

  listJournals(tenantId: string, entityId: string) {
    return this.prisma.journal.findMany({
      where: { tenantId, entityId },
      orderBy: { code: 'asc' },
    });
  }

  async createJournal(
    tenantId: string,
    entityId: string,
    input: { code: string; label: string; type: Prisma.JournalCreateInput['type'] },
  ) {
    return this.prisma.journal.create({
      data: { ...input, tenantId, entityId },
    });
  }
}
