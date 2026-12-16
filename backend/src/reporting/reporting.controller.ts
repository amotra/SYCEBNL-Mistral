import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { ReportingService } from './reporting.service';
import { AnnexesService } from './annexes.service';

@Controller('reports')
@UseGuards(JwtAuthGuard)
export class ReportingController {
  constructor(
    private readonly reporting: ReportingService,
    private readonly annexesService: AnnexesService,
  ) {}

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
