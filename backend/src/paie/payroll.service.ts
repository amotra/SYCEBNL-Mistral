import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateEmployeeInput {
  entityId: string;
  code: string;
  firstName: string;
  lastName: string;
  position?: string;
  grossMonthlySalary?: number;
  hireDate?: string;
}

export interface CreatePeriodInput {
  entityId: string;
  code: string;
  year: number;
  month: number;
}

export interface AddPayslipInput {
  employeeId: string;
  grossSalary?: number;
  cnssEmployeeRate?: number;
  cnssEmployerRate?: number;
  itsAmount?: number;
  allocations?: Array<{ projectId?: string; donorId?: string; percentage: number }>;
}

const CNSS_EMPLOYEE_RATE = 0.063;
const CNSS_EMPLOYER_RATE = 0.154;

const ACCOUNTS = {
  salaries: '6611',
  chargesSociales: '6641',
  personnel: '422',
  cnss: '4318',
  etat: '4421',
  banque: '521',
};

@Injectable()
export class PayrollService {
  constructor(private readonly prisma: PrismaService) {}

  async createEmployee(tenantId: string, input: CreateEmployeeInput) {
    return this.prisma.employee.create({
      data: {
        tenantId,
        entityId: input.entityId,
        code: input.code,
        firstName: input.firstName,
        lastName: input.lastName,
        position: input.position,
        grossMonthlySalary: input.grossMonthlySalary ?? 0,
        hireDate: input.hireDate ? new Date(input.hireDate) : null,
      },
    });
  }

  listEmployees(tenantId: string, entityId: string) {
    return this.prisma.employee.findMany({
      where: { tenantId, entityId },
      orderBy: { code: 'asc' },
    });
  }

  async createPeriod(tenantId: string, input: CreatePeriodInput) {
    if (input.month < 1 || input.month > 12) throw new BadRequestException('Mois invalide');
    return this.prisma.payrollPeriod.create({
      data: {
        tenantId,
        entityId: input.entityId,
        code: input.code,
        year: input.year,
        month: input.month,
      },
    });
  }

  listPeriods(tenantId: string, entityId: string) {
    return this.prisma.payrollPeriod.findMany({
      where: { tenantId, entityId },
      orderBy: { code: 'desc' },
      include: { payslips: true },
    });
  }

  async addPayslip(tenantId: string, periodId: string, input: AddPayslipInput) {
    const period = await this.getPeriod(tenantId, periodId);
    if (period.status !== 'DRAFT') throw new BadRequestException('Période déjà validée');
    const employee = await this.prisma.employee.findFirst({ where: { tenantId, id: input.employeeId } });
    if (!employee) throw new NotFoundException('Employé introuvable');
    const existing = await this.prisma.payslip.findFirst({
      where: { tenantId, periodId, employeeId: input.employeeId },
    });
    if (existing) throw new BadRequestException('Bulletin déjà saisi pour cet employé');
    const gross = input.grossSalary ?? employee.grossMonthlySalary;
    if (gross <= 0) throw new BadRequestException('Salaire brut invalide');
    const cnssEmployee = this.round2(gross * (input.cnssEmployeeRate ?? CNSS_EMPLOYEE_RATE));
    const cnssEmployer = this.round2(gross * (input.cnssEmployerRate ?? CNSS_EMPLOYER_RATE));
    const its = this.round2(input.itsAmount ?? 0);
    const net = this.round2(gross - cnssEmployee - its);
    if (net < 0) throw new BadRequestException('Retenues supérieures au salaire brut');
    if (input.allocations?.length) {
      const totalPct = this.round2(input.allocations.reduce((s, a) => s + a.percentage, 0));
      if (Math.abs(totalPct - 100) > 0.01) {
        throw new BadRequestException(`La somme des affectations doit valoir 100 % (actuellement ${totalPct} %)`);
      }
      for (const a of input.allocations) {
        if (a.percentage <= 0) throw new BadRequestException('Pourcentage d\'affectation invalide');
        if (a.projectId) {
          const project = await this.prisma.project.findFirst({ where: { tenantId, id: a.projectId } });
          if (!project) throw new NotFoundException('Projet introuvable pour une affectation');
        }
        if (a.donorId) {
          const donor = await this.prisma.donor.findFirst({ where: { tenantId, id: a.donorId } });
          if (!donor) throw new NotFoundException('Bailleur introuvable pour une affectation');
        }
        if (!a.projectId && !a.donorId) {
          throw new BadRequestException('Chaque affectation doit porter un projet ou un bailleur');
        }
      }
    }
    const payslip = await this.prisma.payslip.create({
      data: {
        tenantId,
        periodId,
        employeeId: input.employeeId,
        grossSalary: gross,
        cnssEmployee,
        cnssEmployer,
        its,
        netSalary: net,
      },
    });
    if (input.allocations?.length) {
      await this.prisma.payslipAllocation.createMany({
        data: input.allocations.map((a) => ({
          tenantId,
          payslipId: payslip.id,
          projectId: a.projectId,
          donorId: a.donorId,
          percentage: a.percentage,
        })),
      });
    }
    return payslip;
  }

  async validatePeriod(tenantId: string, userId: string, periodId: string) {
    const period = await this.getPeriod(tenantId, periodId);
    if (period.status !== 'DRAFT') throw new BadRequestException('Période déjà validée');
    const payslips = await this.prisma.payslip.findMany({
      where: { tenantId, periodId },
      include: { allocations: true, employee: { select: { code: true, firstName: true, lastName: true } } },
    });
    if (!payslips.length) throw new BadRequestException('Aucun bulletin dans la période');
    const periodDate = new Date(Date.UTC(period.year, period.month - 1, 28));
    const fiscalYearId = await this.fiscalYearForDate(tenantId, period.entityId, periodDate);
    const periodDbId = await this.periodIdFor(tenantId, fiscalYearId, periodDate);
    const codes = [ACCOUNTS.salaries, ACCOUNTS.chargesSociales, ACCOUNTS.personnel, ACCOUNTS.cnss, ACCOUNTS.etat];
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId: period.entityId, code: { in: codes } },
      select: { id: true, code: true },
    });
    const byCode = new Map(accounts.map((a) => [a.code, a.id]));
    for (const code of codes) {
      if (!byCode.has(code)) throw new NotFoundException(`Compte ${code} manquant`);
    }
    const journal = await this.prisma.journal.findFirst({
      where: { tenantId, entityId: period.entityId, code: 'OD' },
    });
    if (!journal) throw new NotFoundException('Journal OD manquant');

    const groups = new Map<string, {
      projectId: string | null;
      donorId: string | null;
      gross: number;
      cnssEmployee: number;
      cnssEmployer: number;
      its: number;
      net: number;
      headcount: number;
    }>();
    for (const payslip of payslips) {
      const allocations = payslip.allocations.length
        ? payslip.allocations
        : [{ projectId: null, donorId: null, percentage: 100 }];
      const headcounts = new Set<string>();
      for (const allocation of allocations) {
        const key = `${allocation.projectId ?? '-'}|${allocation.donorId ?? '-'}`;
        const pct = allocation.percentage / 100;
        let group = groups.get(key);
        if (!group) {
          group = {
            projectId: allocation.projectId ?? null,
            donorId: allocation.donorId ?? null,
            gross: 0,
            cnssEmployee: 0,
            cnssEmployer: 0,
            its: 0,
            net: 0,
            headcount: 0,
          };
          groups.set(key, group);
        }
        group.gross = this.round2(group.gross + Number(payslip.grossSalary) * pct);
        group.cnssEmployee = this.round2(group.cnssEmployee + Number(payslip.cnssEmployee) * pct);
        group.cnssEmployer = this.round2(group.cnssEmployer + Number(payslip.cnssEmployer) * pct);
        group.its = this.round2(group.its + Number(payslip.its) * pct);
        group.net = this.round2(group.net + Number(payslip.netSalary) * pct);
        headcounts.add(payslip.employeeId);
        group.headcount = headcounts.size;
      }
    }

    let firstEntryId: string | null = null;
    for (const group of groups.values()) {
      const entry = await this.prisma.entry.create({
        data: {
          tenantId,
          entityId: period.entityId,
          fiscalYearId,
          periodId: periodDbId,
          journalId: journal.id,
          entryDate: periodDate,
          description: `Paie ${period.code} — ${group.projectId ? 'projet' : 'non affecté'}${group.donorId ? ' / bailleur' : ''}`,
          reference: `PAIE-${period.code}`,
          status: 'VALIDATED',
          createdByUserId: userId,
          validatedAt: new Date(),
          validatedByUserId: userId,
          projectId: group.projectId ?? undefined,
          donorId: group.donorId ?? undefined,
          lines: {
            create: [
              { tenantId, accountId: byCode.get(ACCOUNTS.salaries)!, label: `Salaires bruts ${period.code}`, debit: group.gross, credit: 0 },
              { tenantId, accountId: byCode.get(ACCOUNTS.chargesSociales)!, label: `Charges sociales patronales ${period.code}`, debit: group.cnssEmployer, credit: 0 },
              { tenantId, accountId: byCode.get(ACCOUNTS.cnss)!, label: `CNSS ${period.code}`, debit: 0, credit: this.round2(group.cnssEmployee + group.cnssEmployer) },
              ...(group.its > 0 ? [{ tenantId, accountId: byCode.get(ACCOUNTS.etat)!, label: `ITS ${period.code}`, debit: 0, credit: group.its }] : []),
              { tenantId, accountId: byCode.get(ACCOUNTS.personnel)!, label: `Net à payer ${period.code}`, debit: 0, credit: group.net },
            ],
          },
        },
      });
      if (!firstEntryId) firstEntryId = entry.id;
    }
    return this.prisma.payrollPeriod.update({
      where: { id: period.id },
      data: { status: 'VALIDATED', entryId: firstEntryId },
    });
  }

  async payPeriod(tenantId: string, userId: string, periodId: string, paymentAccountCode: string) {
    const period = await this.getPeriod(tenantId, periodId);
    if (period.status === 'DRAFT') throw new BadRequestException('Période non validée');
    if (period.paymentEntryId) throw new BadRequestException('Salaires déjà payés');
    const payslips = await this.prisma.payslip.findMany({ where: { tenantId, periodId } });
    const totals = this.totals(payslips);
    const entry = await this.postPayment(tenantId, userId, period, paymentAccountCode, [
      { code: ACCOUNTS.personnel, debit: totals.net, label: `Paiement salaires ${period.code}` },
      { code: paymentAccountCode, debit: 0, credit: totals.net, label: `Paiement salaires ${period.code}` },
    ], `Paiement salaires ${period.code}`);
    return this.prisma.payrollPeriod.update({
      where: { id: period.id },
      data: { status: 'PAID', paymentEntryId: entry.id },
    });
  }

  async paySocial(tenantId: string, userId: string, periodId: string, paymentAccountCode: string) {
    const period = await this.getPeriod(tenantId, periodId);
    if (period.status === 'DRAFT') throw new BadRequestException('Période non validée');
    if (period.socialEntryId) throw new BadRequestException('Organismes sociaux déjà réglés');
    const payslips = await this.prisma.payslip.findMany({ where: { tenantId, periodId } });
    const totals = this.totals(payslips);
    const cnss = this.round2(totals.cnssEmployee + totals.cnssEmployer);
    const entry = await this.postPayment(tenantId, userId, period, paymentAccountCode, [
      ...(cnss > 0 ? [{ code: ACCOUNTS.cnss, debit: cnss, label: `Règlement CNSS ${period.code}` }] : []),
      ...(totals.its > 0 ? [{ code: ACCOUNTS.etat, debit: totals.its, label: `Règlement ITS ${period.code}` }] : []),
      { code: paymentAccountCode, debit: 0, credit: this.round2(cnss + totals.its), label: `Règlement charges sociales et ITS ${period.code}` },
    ], `Règlement CNSS et ITS ${period.code}`);
    return this.prisma.payrollPeriod.update({
      where: { id: period.id },
      data: { socialEntryId: entry.id },
    });
  }

  async periodReport(tenantId: string, periodId: string) {
    const period = await this.getPeriod(tenantId, periodId);
    const payslips = await this.prisma.payslip.findMany({
      where: { tenantId, periodId },
      include: { employee: { select: { code: true, firstName: true, lastName: true, position: true } } },
    });
    const totals = this.totals(payslips);
    return {
      period: { id: period.id, code: period.code, status: period.status },
      totals,
      payslips,
    };
  }

  async analyticReport(tenantId: string, entityId: string, fiscalYearId?: string) {
    const dateFilter = fiscalYearId
      ? await (async () => {
          const fy = await this.prisma.fiscalYear.findFirst({ where: { tenantId, id: fiscalYearId, entityId } });
          if (!fy) throw new NotFoundException('Exercice introuvable');
          return { gte: fy.startDate, lte: fy.endDate };
        })()
      : null;
    const allocations = await this.prisma.payslipAllocation.findMany({
      where: {
        tenantId,
        payslip: { period: { entityId } },
      },
      include: {
        payslip: {
          include: {
            period: { select: { code: true, year: true, month: true, status: true } },
            employee: { select: { code: true, firstName: true, lastName: true, position: true } },
          },
        },
      },
    });
    const projectIds = [...new Set(allocations.map((a) => a.projectId).filter((v): v is string => !!v))];
    const donorIds = [...new Set(allocations.map((a) => a.donorId).filter((v): v is string => !!v))];
    const projects = projectIds.length
      ? await this.prisma.project.findMany({ where: { tenantId, id: { in: projectIds } }, select: { id: true, code: true, name: true } })
      : [];
    const donors = donorIds.length
      ? await this.prisma.donor.findMany({ where: { tenantId, id: { in: donorIds } }, select: { id: true, code: true, name: true } })
      : [];
    const projectById = new Map(projects.map((p) => [p.id, p]));
    const donorById = new Map(donors.map((d) => [d.id, d]));
    const filtered = dateFilter
      ? allocations.filter((a) => {
          const d = a.payslip.period.year && a.payslip.period.month
            ? new Date(Date.UTC(a.payslip.period.year, a.payslip.period.month - 1, 28))
            : null;
          return d !== null && d >= dateFilter.gte && d <= dateFilter.lte;
        })
      : allocations;
    const groups = new Map<string, {
      projectId: string | null;
      projectCode: string | null;
      projectName: string | null;
      donorId: string | null;
      donorName: string | null;
      gross: number;
      cnssEmployee: number;
      cnssEmployer: number;
      its: number;
      net: number;
      headcount: number;
      periods: Set<string>;
      employees: Set<string>;
    }>();
    for (const a of filtered) {
      const key = `${a.projectId ?? '-'}|${a.donorId ?? '-'}`;
      let g = groups.get(key);
      if (!g) {
        g = {
          projectId: a.projectId,
          projectCode: projectById.get(a.projectId ?? '')?.code ?? null,
          projectName: projectById.get(a.projectId ?? '')?.name ?? null,
          donorId: a.donorId,
          donorName: donorById.get(a.donorId ?? '')?.name ?? null,
          gross: 0,
          cnssEmployee: 0,
          cnssEmployer: 0,
          its: 0,
          net: 0,
          headcount: 0,
          periods: new Set(),
          employees: new Set(),
        };
        groups.set(key, g);
      }
      const pct = a.percentage / 100;
      g.gross = this.round2(g.gross + Number(a.payslip.grossSalary) * pct);
      g.cnssEmployee = this.round2(g.cnssEmployee + Number(a.payslip.cnssEmployee) * pct);
      g.cnssEmployer = this.round2(g.cnssEmployer + Number(a.payslip.cnssEmployer) * pct);
      g.its = this.round2(g.its + Number(a.payslip.its) * pct);
      g.net = this.round2(g.net + Number(a.payslip.netSalary) * pct);
      g.periods.add(a.payslip.period.code);
      g.employees.add(a.payslip.employeeId);
      g.headcount = g.employees.size;
    }
    const byProject = [...groups.values()].map((g) => ({
      projectId: g.projectId,
      projectCode: g.projectCode,
      projectName: g.projectName ?? 'Non affecté',
      donorId: g.donorId,
      donorName: g.donorName,
      headcount: g.headcount,
      periods: [...g.periods].sort(),
      gross: g.gross,
      cnssEmployee: g.cnssEmployee,
      cnssEmployer: g.cnssEmployer,
      its: g.its,
      net: g.net,
      coutTotal: this.round2(g.gross + g.cnssEmployer),
    }));
    return {
      ...(fiscalYearId ? { fiscalYearId } : {}),
      totalCout: this.round2(byProject.reduce((s, g) => s + g.coutTotal, 0)),
      totalNet: this.round2(byProject.reduce((s, g) => s + g.net, 0)),
      byProject: byProject.sort((a, b) => b.coutTotal - a.coutTotal),
    };
  }

  private async postPayment(
    tenantId: string,
    userId: string,
    period: { entityId: string; year: number; month: number; code: string },
    paymentAccountCode: string,
    lines: Array<{ code: string; debit?: number; credit?: number; label: string }>,
    description: string,
  ) {
    const paymentDate = new Date(Date.UTC(period.year, period.month, 5));
    const fiscalYearId = await this.fiscalYearForDate(tenantId, period.entityId, paymentDate);
    const periodId = await this.periodIdFor(tenantId, fiscalYearId, paymentDate);
    const codes = [...new Set(lines.map((l) => l.code))];
    const accounts = await this.prisma.account.findMany({
      where: { tenantId, entityId: period.entityId, code: { in: codes } },
      select: { id: true, code: true },
    });
    const byCode = new Map(accounts.map((a) => [a.code, a.id]));
    for (const code of codes) {
      if (!byCode.has(code)) throw new NotFoundException(`Compte ${code} manquant`);
    }
    const journal = await this.prisma.journal.findFirst({
      where: { tenantId, entityId: period.entityId, code: 'BQ' },
    });
    if (!journal) throw new NotFoundException('Journal BQ manquant');
    return this.prisma.entry.create({
      data: {
        tenantId,
        entityId: period.entityId,
        fiscalYearId,
        periodId,
        journalId: journal.id,
        entryDate: paymentDate,
        description,
        reference: `PAIE-${period.code}`,
        status: 'VALIDATED',
        createdByUserId: userId,
        validatedAt: new Date(),
        validatedByUserId: userId,
        lines: {
          create: lines.map((l) => ({
            tenantId,
            accountId: byCode.get(l.code)!,
            label: l.label,
            debit: l.debit ?? 0,
            credit: l.credit ?? 0,
          })),
        },
      },
    });
  }

  private totals(payslips: Array<{ grossSalary: number; cnssEmployee: number; cnssEmployer: number; its: number; netSalary: number }>) {
    return {
      gross: this.round2(payslips.reduce((s, p) => s + Number(p.grossSalary), 0)),
      cnssEmployee: this.round2(payslips.reduce((s, p) => s + Number(p.cnssEmployee), 0)),
      cnssEmployer: this.round2(payslips.reduce((s, p) => s + Number(p.cnssEmployer), 0)),
      its: this.round2(payslips.reduce((s, p) => s + Number(p.its), 0)),
      net: this.round2(payslips.reduce((s, p) => s + Number(p.netSalary), 0)),
    };
  }

  private async getPeriod(tenantId: string, periodId: string) {
    const period = await this.prisma.payrollPeriod.findFirst({ where: { tenantId, id: periodId } });
    if (!period) throw new NotFoundException('Période de paie introuvable');
    return period;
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
