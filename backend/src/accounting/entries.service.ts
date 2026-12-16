import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EntryStatus, PeriodStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

export interface EntryLineInput {
  accountCode: string;
  label: string;
  debit: number;
  credit: number;
}

export interface CreateEntryInput {
  entityId: string;
  journalCode: string;
  entryDate: string;
  description: string;
  pieceNumber?: string;
  reference?: string;
  projectId?: string;
  donorId?: string;
  lines: EntryLineInput[];
}

@Injectable()
export class EntriesService {
  constructor(private readonly prisma: PrismaService) {}

  async createEntry(
    tenantId: string,
    userId: string,
    input: CreateEntryInput,
    options: { status?: EntryStatus } = {},
  ) {
    if (!input.lines?.length) {
      throw new BadRequestException('Au moins une ligne est requise');
    }
    const totalDebit = this.round2(input.lines.reduce((s, l) => s + (l.debit ?? 0), 0));
    const totalCredit = this.round2(input.lines.reduce((s, l) => s + (l.credit ?? 0), 0));
    if (totalDebit !== totalCredit) {
      throw new BadRequestException(
        `Écriture déséquilibrée : débit ${totalDebit} ≠ crédit ${totalCredit}`,
      );
    }
    for (const [index, line] of input.lines.entries()) {
      if (line.debit < 0 || line.credit < 0) {
        throw new BadRequestException(`Ligne ${index + 1} : montants négatifs interdits`);
      }
      if (line.debit === 0 && line.credit === 0) {
        throw new BadRequestException(`Ligne ${index + 1} : débit et crédit nuls`);
      }
      if (line.debit > 0 && line.credit > 0) {
        throw new BadRequestException(`Ligne ${index + 1} : débit et crédit simultanés`);
      }
      if (!line.label || !line.accountCode) {
        throw new BadRequestException(`Ligne ${index + 1} : compte et libellé obligatoires`);
      }
    }
    const entryDate = new Date(input.entryDate);
    const fiscalYear = await this.prisma.fiscalYear.findFirst({
      where: {
        tenantId,
        entityId: input.entityId,
        startDate: { lte: entryDate },
        endDate: { gte: entryDate },
      },
    });
    if (!fiscalYear) {
      throw new BadRequestException(
        `Aucun exercice ouvert couvre la date ${input.entryDate}`,
      );
    }
    if (fiscalYear.status === 'CLOSED') {
      throw new BadRequestException('Exercice clôturé : saisie interdite');
    }
    if (fiscalYear.status === 'CLOSING' && !input.description?.startsWith('[CLÔTURE]')) {
      throw new BadRequestException(
        'Exercice en cours de clôture : seules les écritures de clôture sont admises',
      );
    }
    const period = await this.prisma.period.findFirst({
      where: { fiscalYearId: fiscalYear.id, startDate: { lte: entryDate }, endDate: { gte: entryDate } },
    });
    if (!period || period.status !== PeriodStatus.OPEN) {
      throw new BadRequestException('Période fermée : saisie interdite sur cette période');
    }
    const journal = await this.prisma.journal.findFirst({
      where: { tenantId, entityId: input.entityId, code: input.journalCode },
    });
    if (!journal) {
      throw new NotFoundException(`Journal ${input.journalCode} introuvable`);
    }
    const accountCodes = [...new Set(input.lines.map((l) => l.accountCode))];
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId: input.entityId, code: { in: accountCodes }, isActive: true },
    });
    if (accounts.length !== accountCodes.length) {
      const found = new Set(accounts.map((a) => a.code));
      const missing = accountCodes.filter((c) => !found.has(c));
      throw new BadRequestException(`Comptes inconnus ou inactifs : ${missing.join(', ')}`);
    }
    const accountByCode = new Map(accounts.map((a) => [a.code, a]));

    return this.prisma.entry.create({
      data: {
        tenantId,
        entityId: input.entityId,
        fiscalYearId: fiscalYear.id,
        periodId: period.id,
        journalId: journal.id,
        entryDate,
        description: input.description,
        pieceNumber: input.pieceNumber,
        reference: input.reference,
        projectId: input.projectId,
        donorId: input.donorId,
        status: options.status ?? 'DRAFT',
        createdByUserId: userId,
        validatedAt: options.status === 'VALIDATED' ? new Date() : null,
        validatedByUserId: options.status === 'VALIDATED' ? userId : null,
        lines: {
          create: input.lines.map((line) => ({
            tenantId,
            accountId: accountByCode.get(line.accountCode)!.id,
            label: line.label,
            debit: line.debit,
            credit: line.credit,
          })),
        },
      },
      include: { lines: { include: { account: true } }, journal: true },
    });
  }

  async validateEntry(tenantId: string, userId: string, entryId: string) {
    const entry = await this.prisma.entry.findFirst({
      where: { tenantId, id: entryId },
      include: { period: true, fiscalYear: true },
    });
    if (!entry) {
      throw new NotFoundException('Écriture introuvable');
    }
    if (entry.status === 'VALIDATED') {
      throw new BadRequestException('Écriture déjà validée');
    }
    if (entry.period.status !== PeriodStatus.OPEN) {
      throw new BadRequestException('Période fermée : validation impossible');
    }
    return this.prisma.entry.update({
      where: { id: entryId },
      data: {
        status: 'VALIDATED',
        validatedAt: new Date(),
        validatedByUserId: userId,
      },
      include: { lines: { include: { account: true } }, journal: true },
    });
  }

  async deleteDraft(tenantId: string, entryId: string) {
    const entry = await this.prisma.entry.findFirst({
      where: { tenantId, id: entryId },
    });
    if (!entry) {
      throw new NotFoundException('Écriture introuvable');
    }
    if (entry.status !== 'DRAFT') {
      throw new ForbiddenException(
        'Une écriture validée est immuable : passez par une écriture de contre-passation',
      );
    }
    await this.prisma.entry.delete({ where: { id: entryId } });
    return { deleted: entryId };
  }

  async listEntries(
    tenantId: string,
    filters: {
      entityId?: string;
      fiscalYearId?: string;
      journalCode?: string;
      status?: EntryStatus;
      from?: string;
      to?: string;
    },
  ) {
    const journalFilter = filters.journalCode
      ? await this.prisma.journal.findFirst({
          where: { tenantId, code: filters.journalCode },
        })
      : null;
    return this.prisma.entry.findMany({
      where: {
        tenantId,
        ...(filters.entityId ? { entityId: filters.entityId } : {}),
        ...(filters.fiscalYearId ? { fiscalYearId: filters.fiscalYearId } : {}),
        ...(filters.status ? { status: filters.status } : {}),
        ...(journalFilter ? { journalId: journalFilter.id } : {}),
        ...(filters.from || filters.to
          ? {
              entryDate: {
                ...(filters.from ? { gte: new Date(filters.from) } : {}),
                ...(filters.to ? { lte: new Date(filters.to) } : {}),
              },
            }
          : {}),
      },
      include: {
        journal: true,
        lines: { include: { account: true } },
        project: true,
        donor: true,
      },
      orderBy: [{ entryDate: 'asc' }, { createdAt: 'asc' }],
    });
  }

  private round2(value: number): number {
    return Math.round(value * 100) / 100;
  }
}
