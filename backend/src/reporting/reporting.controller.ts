import { BadRequestException, Controller, Get, Query, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { ReportingService } from './reporting.service';
import { AnnexesService } from './annexes.service';
import { DashboardService } from './dashboard.service';
import { ExportsService } from './exports.service';

@Controller('reports')
@UseGuards(JwtAuthGuard)
export class ReportingController {
  constructor(
    private readonly reporting: ReportingService,
    private readonly annexesService: AnnexesService,
    private readonly dashboardService: DashboardService,
    private readonly exports: ExportsService,
  ) {}

  @Get('dashboard')
  dashboard(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.dashboardService.kpis(user.tenantId, entityId, fiscalYearId);
  }

  @Get('pdf')
  async pdf(
    @Query('name') name: string,
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @Query('donorId') donorId: string | undefined,
    @Res() res: Response,
    @CurrentUser() user: RequestUser,
  ) {
    const { buffer, filename } = await this.exports.pdf(user.tenantId, name, entityId, fiscalYearId, donorId || undefined);
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${filename}"`,
    });
    res.end(buffer);
  }

  @Get('excel')
  async excel(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @Query('donorId') donorId: string | undefined,
    @Res() res: Response,
    @CurrentUser() user: RequestUser,
  ) {
    const { buffer, filename } = await this.exports.excel(user.tenantId, entityId, fiscalYearId, donorId || undefined);
    res.set({
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="${filename}"`,
    });
    res.end(buffer);
  }

  @Get('bilan')
  bilan(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.reporting.bilan(user.tenantId, entityId, fiscalYearId);
  }

  @Get('compte-de-resultat')
  compteResultat(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.reporting.compteResultat(user.tenantId, entityId, fiscalYearId);
  }

  @Get('tableau-emplois-ressources')
  ter(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.reporting.tableauEmploisRessources(user.tenantId, entityId, fiscalYearId);
  }

  @Get('smt')
  smt(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.reporting.smt(user.tenantId, entityId, fiscalYearId);
  }

  @Get('bailleur')
  bailleur(
    @Query('entityId') entityId: string,
    @Query('donorId') donorId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.reporting.bailleur(user.tenantId, entityId, donorId, fiscalYearId);
  }

  @Get('annexes')
  annexes(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.annexesService.annexes(user.tenantId, entityId, fiscalYearId);
  }

  @Get('annexes-smt')
  annexesSmt(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.annexesService.annexesSmt(user.tenantId, entityId, fiscalYearId);
  }

  @Get('bailleur-formate')
  bailleurFormate(
    @Query('entityId') entityId: string,
    @Query('donorId') donorId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.annexesService.rapportBailleurFormate(user.tenantId, entityId, donorId, fiscalYearId);
  }
}
