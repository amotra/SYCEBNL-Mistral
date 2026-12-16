import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { IsDateString, IsIn, IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { GrantsService } from './grants.service';

class CreateProjectDto {
  @IsString()
  entityId!: string;

  @IsString()
  @MinLength(2)
  code!: string;

  @IsString()
  @MinLength(2)
  name!: string;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;
}

class CreateDonorDto {
  @IsString()
  entityId!: string;

  @IsString()
  @MinLength(2)
  code!: string;

  @IsString()
  @MinLength(2)
  name!: string;

  @IsOptional()
  @IsIn(['BAILLEUR', 'MEMBRE', 'AUTRE'])
  kind?: 'BAILLEUR' | 'MEMBRE' | 'AUTRE';

  @IsOptional()
  @IsString()
  notes?: string;
}

class CreateGrantDto {
  @IsString()
  entityId!: string;

  @IsString()
  donorId!: string;

  @IsString()
  projectId!: string;

  @IsString()
  @MinLength(2)
  grantNumber!: string;

  @IsOptional()
  @IsIn(['MULTILATERAL', 'BILATERAL', 'ETAT', 'ONG', 'FONDATION', 'PRIVE', 'AUTRE'])
  category?: string;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsNumber()
  @Min(0.01)
  originalAmount?: number;

  @IsOptional()
  @IsNumber()
  @Min(0.000001)
  exchangeRate?: number;

  @IsOptional()
  @IsNumber()
  @Min(0.01)
  totalAmount?: number;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

@Controller('grants')
@UseGuards(JwtAuthGuard)
export class GrantsController {
  constructor(private readonly service: GrantsService) {}

  @Post('projects')
  createProject(@Body() dto: CreateProjectDto, @CurrentUser() user: RequestUser) {
    return this.service.createProject(user.tenantId, dto);
  }

  @Get('projects')
  listProjects(@Query('entityId') entityId: string, @CurrentUser() user: RequestUser) {
    return this.service.listProjects(user.tenantId, entityId);
  }

  @Post('donors')
  createDonor(@Body() dto: CreateDonorDto, @CurrentUser() user: RequestUser) {
    return this.service.createDonor(user.tenantId, dto);
  }

  @Get('donors')
  listDonors(@Query('entityId') entityId: string, @CurrentUser() user: RequestUser) {
    return this.service.listDonors(user.tenantId, entityId);
  }

  @Post()
  create(@Body() dto: CreateGrantDto, @CurrentUser() user: RequestUser) {
    return this.service.createGrant(user.tenantId, dto);
  }

  @Get()
  list(
    @Query('entityId') entityId: string,
    @Query('donorId') donorId: string | undefined,
    @Query('projectId') projectId: string | undefined,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.listGrants(user.tenantId, entityId, donorId, projectId);
  }

  @Get('report/project/:projectId')
  projectReport(
    @Param('projectId') projectId: string,
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string | undefined,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.projectReport(user.tenantId, entityId, projectId, fiscalYearId);
  }

  @Get('report/donor/:donorId')
  donorReport(
    @Param('donorId') donorId: string,
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string | undefined,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.donorReport(user.tenantId, entityId, donorId, fiscalYearId);
  }
}
