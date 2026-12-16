import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { IsArray, IsDateString, IsEmail, IsNumber, IsOptional, IsString, Min, MinLength, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { SalesService } from './sales.service';

class CreateClientDto {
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

class ClientInvoiceLineDto {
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

class CreateClientInvoiceDto {
  @IsString()
  entityId!: string;

  @IsString()
  clientId!: string;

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
  @Type(() => ClientInvoiceLineDto)
  lines!: ClientInvoiceLineDto[];
}

class PayClientInvoiceDto {
  @IsDateString()
  paymentDate!: string;

  @IsNumber()
  @Min(0.01)
  amount!: number;

  @IsString()
  @MinLength(2)
  paymentAccountCode!: string;
}

@Controller('sales')
@UseGuards(JwtAuthGuard)
export class SalesController {
  constructor(private readonly service: SalesService) {}

  @Post('clients')
  createClient(@Body() dto: CreateClientDto, @CurrentUser() user: RequestUser) {
    return this.service.createClient(user.tenantId, dto);
  }

  @Get('clients')
  listClients(@Query('entityId') entityId: string, @CurrentUser() user: RequestUser) {
    return this.service.listClients(user.tenantId, entityId);
  }

  @Post('invoices')
  createInvoice(@Body() dto: CreateClientInvoiceDto, @CurrentUser() user: RequestUser) {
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
  pay(@Param('id') id: string, @Body() dto: PayClientInvoiceDto, @CurrentUser() user: RequestUser) {
    return this.service.payInvoice(user.tenantId, user.sub, id, dto);
  }
}
