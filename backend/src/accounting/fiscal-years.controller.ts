import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { IsDateString, IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { FiscalYearsService } from './fiscal-years.service';

class CreateFiscalYearDto {
  @IsString()
  entityId!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(20)
  code!: string;

  @IsDateString()
  startDate!: string;

  @IsDateString()
  endDate!: string;
}

@Controller('fiscal-years')
@UseGuards(JwtAuthGuard)
export class FiscalYearsController {
  constructor(private readonly fiscalYears: FiscalYearsService) {}

  @Post()
  create(@Body() dto: CreateFiscalYearDto, @CurrentUser() user: RequestUser) {
    return this.fiscalYears.createFiscalYear(user.tenantId, dto);
  }

  @Get()
  list(
    @Query('entityId') entityId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.fiscalYears.listFiscalYears(user.tenantId, entityId);
  }

  @Get(':id')
  get(@Param('id') id: string, @CurrentUser() user: RequestUser) {
    return this.fiscalYears.getFiscalYear(user.tenantId, id);
  }

  @Post('periods/:periodId/close')
  closePeriod(@Param('periodId') periodId: string, @CurrentUser() user: RequestUser) {
    return this.fiscalYears.closePeriod(user.tenantId, periodId);
  }

  @Post('periods/:periodId/reopen')
  reopenPeriod(@Param('periodId') periodId: string, @CurrentUser() user: RequestUser) {
    return this.fiscalYears.reopenPeriod(user.tenantId, periodId);
  }
}
