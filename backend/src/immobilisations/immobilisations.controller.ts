import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { IsDateString, IsInt, IsNumber, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { ImmobilisationsService } from './immobilisations.service';

class CreateAssetDto {
  @IsString()
  entityId!: string;

  @IsString()
  @MinLength(2)
  code!: string;

  @IsString()
  @MinLength(2)
  label!: string;

  @IsString()
  @MinLength(2)
  accountCode!: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsDateString()
  acquisitionDate!: string;

  @IsNumber()
  @Min(1)
  amount!: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(50)
  usefulLifeYears?: number;

  @IsOptional()
  @IsString()
  donorId?: string;

  @IsOptional()
  @IsString()
  projectId?: string;

  @IsOptional()
  postAcquisition?: boolean;

  @IsOptional()
  @IsString()
  paymentAccountCode?: string;
}

class DisposeDto {
  @IsDateString()
  disposalDate!: string;

  @IsNumber()
  @Min(1)
  disposalAmount!: number;

  @IsString()
  @MinLength(2)
  paymentAccountCode!: string;
}

@Controller('assets')
@UseGuards(JwtAuthGuard)
export class ImmobilisationsController {
  constructor(private readonly service: ImmobilisationsService) {}

  @Post()
  create(@Body() dto: CreateAssetDto, @CurrentUser() user: RequestUser) {
    return this.service.createAsset(user.tenantId, user.sub, dto);
  }

  @Get()
  list(@Query('entityId') entityId: string, @CurrentUser() user: RequestUser) {
    return this.service.listAssets(user.tenantId, entityId);
  }

  @Get(':id/schedule')
  schedule(@Param('id') id: string, @CurrentUser() user: RequestUser) {
    return this.service.amortizationPlan(user.tenantId, id);
  }

  @Post(':id/disposal')
  dispose(@Param('id') id: string, @Body() dto: DisposeDto, @CurrentUser() user: RequestUser) {
    return this.service.dispose(user.tenantId, user.sub, id, dto);
  }

  @Post('amortizations/run')
  run(
    @Body() dto: { fiscalYearId: string },
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.runAmortizations(user.tenantId, user.sub, dto.fiscalYearId);
  }
}
