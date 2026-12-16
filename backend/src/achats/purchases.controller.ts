import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { IsArray, IsDateString, IsEmail, IsNumber, IsOptional, IsString, Min, MinLength, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { PurchasesService } from './purchases.service';

class CreateSupplierDto {
  @IsString()
  entityId!: string;

  @IsString()
  @MinLength(2)
  code!: string;

  @IsString()
  @MinLength(2)
  name!: string;

  @IsOptional()
  @IsEmail()
  contactEmail?: string;

  @IsOptional()
  @IsString()
  contactPhone?: string;

  @IsOptional()
  @IsString()
  accountCode?: string;
}

class InvoiceLineDto {
  @IsString()
  @MinLength(2)
  accountCode!: string;

  @IsString()
  @MinLength(2)
  label!: string;

  @IsNumber()
  @Min(0.01)
  amount!: number;
}

class CreateInvoiceDto {
  @IsString()
  entityId!: string;

  @IsString()
  supplierId!: string;

  @IsString()
  @MinLength(1)
  invoiceNumber!: string;

  @IsDateString()
  invoiceDate!: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InvoiceLineDto)
  lines!: InvoiceLineDto[];
}

class PayInvoiceDto {
  @IsDateString()
  paymentDate!: string;

  @IsNumber()
  @Min(0.01)
  amount!: number;

  @IsString()
  @MinLength(2)
  paymentAccountCode!: string;
}

class AgingQueryDto {
  @IsString()
  entityId!: string;

  @IsOptional()
  @IsDateString()
  asOf?: string;
}

@Controller('purchases')
@UseGuards(JwtAuthGuard)
export class PurchasesController {
  constructor(private readonly service: PurchasesService) {}

  @Post('suppliers')
  createSupplier(@Body() dto: CreateSupplierDto, @CurrentUser() user: RequestUser) {
    return this.service.createSupplier(user.tenantId, dto);
  }

  @Get('suppliers')
  listSuppliers(@Query('entityId') entityId: string, @CurrentUser() user: RequestUser) {
    return this.service.listSuppliers(user.tenantId, entityId);
  }

  @Post('invoices')
  createInvoice(@Body() dto: CreateInvoiceDto, @CurrentUser() user: RequestUser) {
    return this.service.createInvoice(user.tenantId, dto);
  }

  @Get('invoices')
  listInvoices(
    @Query('entityId') entityId: string,
    @Query('status') status: string | undefined,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.listInvoices(user.tenantId, entityId, status);
  }

  @Post('invoices/:id/validate')
  validate(@Param('id') id: string, @CurrentUser() user: RequestUser) {
    return this.service.validateInvoice(user.tenantId, user.sub, id);
  }

  @Post('invoices/:id/pay')
  pay(@Param('id') id: string, @Body() dto: PayInvoiceDto, @CurrentUser() user: RequestUser) {
    return this.service.payInvoice(user.tenantId, user.sub, id, dto);
  }

  @Get('aging')
  aging(@Query() query: AgingQueryDto, @CurrentUser() user: RequestUser) {
    return this.service.agingReport(user.tenantId, query.entityId, query.asOf ?? new Date().toISOString().slice(0, 10));
  }
}
