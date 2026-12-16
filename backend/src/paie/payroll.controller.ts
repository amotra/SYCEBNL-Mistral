import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { IsArray, IsDateString, IsInt, IsNumber, IsOptional, IsString, Max, Min, MinLength, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { PayrollService } from './payroll.service';

class CreateEmployeeDto {
  @IsString()
  entityId!: string;

  @IsString()
  @MinLength(2)
  code!: string;

  @IsString()
  @MinLength(1)
  firstName!: string;

  @IsString()
  @MinLength(1)
  lastName!: string;

  @IsOptional()
  @IsString()
  position?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  grossMonthlySalary?: number;

  @IsOptional()
  @IsDateString()
  hireDate?: string;
}

class CreatePeriodDto {
  @IsString()
  entityId!: string;

  @IsString()
  @MinLength(2)
  code!: string;

  @IsInt()
  @Min(2000)
  year!: number;

  @IsInt()
  @Min(1)
  @Max(12)
  month!: number;
}

class AllocationDto {
  @IsOptional()
  @IsString()
  projectId?: string;

  @IsOptional()
  @IsString()
  donorId?: string;

  @IsNumber()
  @Min(0.01)
  @Max(100)
  percentage!: number;
}

class AddPayslipDto {
  @IsString()
  employeeId!: string;

  @IsOptional()
  @IsNumber()
  @Min(0.01)
  grossSalary?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(0.5)
  cnssEmployeeRate?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(0.5)
  cnssEmployerRate?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  itsAmount?: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AllocationDto)
  allocations?: AllocationDto[];
}

class PayDto {
  @IsOptional()
  @IsString()
  paymentAccountCode?: string;
}

@Controller('payroll')
@UseGuards(JwtAuthGuard)
export class PayrollController {
  constructor(private readonly service: PayrollService) {}

  @Post('employees')
  createEmployee(@Body() dto: CreateEmployeeDto, @CurrentUser() user: RequestUser) {
    return this.service.createEmployee(user.tenantId, dto);
  }

  @Get('employees')
  listEmployees(@Query('entityId') entityId: string, @CurrentUser() user: RequestUser) {
    return this.service.listEmployees(user.tenantId, entityId);
  }

  @Post('periods')
  createPeriod(@Body() dto: CreatePeriodDto, @CurrentUser() user: RequestUser) {
    return this.service.createPeriod(user.tenantId, dto);
  }

  @Get('periods')
  listPeriods(@Query('entityId') entityId: string, @CurrentUser() user: RequestUser) {
    return this.service.listPeriods(user.tenantId, entityId);
  }

  @Post('periods/:id/payslips')
  addPayslip(@Param('id') id: string, @Body() dto: AddPayslipDto, @CurrentUser() user: RequestUser) {
    return this.service.addPayslip(user.tenantId, id, dto);
  }

  @Post('periods/:id/validate')
  validate(@Param('id') id: string, @CurrentUser() user: RequestUser) {
    return this.service.validatePeriod(user.tenantId, user.sub, id);
  }

  @Post('periods/:id/pay')
  pay(@Param('id') id: string, @Body() dto: PayDto, @CurrentUser() user: RequestUser) {
    return this.service.payPeriod(user.tenantId, user.sub, id, dto.paymentAccountCode ?? '521');
  }

  @Post('periods/:id/pay-social')
  paySocial(@Param('id') id: string, @Body() dto: PayDto, @CurrentUser() user: RequestUser) {
    return this.service.paySocial(user.tenantId, user.sub, id, dto.paymentAccountCode ?? '521');
  }

  @Get('analytic-report')
  analyticReport(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string | undefined,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.analyticReport(user.tenantId, entityId, fiscalYearId);
  }

  @Get('periods/:id/report')
  report(@Param('id') id: string, @CurrentUser() user: RequestUser) {
    return this.service.periodReport(user.tenantId, id);
  }
}
