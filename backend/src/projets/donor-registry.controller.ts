import { Body, Controller, Get, Header, Post, Query, UseGuards } from '@nestjs/common';
import { IsBoolean, IsDateString, IsIn, IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { DonorRegistryService } from './donor-registry.service';

class CreateRegistryEntryDto {
  @IsString()
  entityId!: string;

  @IsDateString()
  receivedAt!: string;

  @IsString()
  @MinLength(2)
  donorName!: string;

  @IsIn(['PP', 'PM'])
  donorType!: 'PP' | 'PM';

  @IsOptional()
  @IsString()
  registrationNumber?: string;

  @IsOptional()
  @IsString()
  domicile?: string;

  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsIn(['NUMERAIRE', 'NATURE', 'PRESTATION', 'SUBVENTION_PUBLIQUE'])
  nature!: 'NUMERAIRE' | 'NATURE' | 'PRESTATION' | 'SUBVENTION_PUBLIQUE';

  @IsOptional()
  @IsString()
  natureDetail?: string;

  @IsOptional()
  @IsString()
  liberationMode?: string;

  @IsOptional()
  @IsString()
  originalCurrency?: string;

  @IsOptional()
  @IsNumber()
  originalAmount?: number;

  @IsNumber()
  @Min(0.01)
  valorizationXof!: number;

  @IsIn(['LIBRES', 'AFFECTE'])
  allocation!: 'LIBRES' | 'AFFECTE';

  @IsOptional()
  @IsString()
  projectId?: string;

  @IsOptional()
  @IsString()
  conventionRef?: string;

  @IsOptional()
  @IsString()
  accountingPieceRef?: string;

  @IsOptional()
  @IsString()
  pvReference?: string;

  @IsOptional()
  @IsString()
  notarialActRef?: string;

  @IsOptional()
  @IsString()
  acceptancePvRef?: string;

  @IsOptional()
  @IsString()
  signatureName?: string;

  @IsOptional()
  @IsBoolean()
  isPublicCollection?: boolean;

  @IsOptional()
  @IsBoolean()
  isLegacy?: boolean;
}

@Controller('grants/donor-registry')
@UseGuards(JwtAuthGuard)
export class DonorRegistryController {
  constructor(private readonly service: DonorRegistryService) {}

  @Post()
  create(@Body() dto: CreateRegistryEntryDto, @CurrentUser() user: RequestUser) {
    return this.service.createEntry(user.tenantId, user.sub, dto);
  }

  @Get()
  list(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string | undefined,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.listEntries(user.tenantId, entityId, fiscalYearId);
  }

  @Get('summary')
  summary(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string | undefined,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.summary(user.tenantId, entityId, fiscalYearId);
  }

  @Get('export')
  @Header('Content-Type', 'text/csv; charset=utf-8')
  async export(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string | undefined,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.exportCsv(user.tenantId, entityId, fiscalYearId);
  }
}
