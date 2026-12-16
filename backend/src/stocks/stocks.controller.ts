import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { IsDateString, IsIn, IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { StocksService } from './stocks.service';

class CreateStockItemDto {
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
  stockAccountCode!: string;

  @IsOptional()
  @IsString()
  unit?: string;

  @IsOptional()
  @IsString()
  donorId?: string;

  @IsOptional()
  @IsString()
  projectId?: string;
}

class StockInDto {
  @IsString()
  itemId!: string;

  @IsNumber()
  @Min(0.001)
  quantity!: number;

  @IsNumber()
  @Min(0)
  unitCost!: number;

  @IsDateString()
  movementDate!: string;

  @IsIn(['ACHAT', 'DON'])
  reason!: 'ACHAT' | 'DON';

  @IsOptional()
  @IsString()
  counterparty?: string;

  @IsOptional()
  @IsString()
  paymentAccountCode?: string;
}

class StockOutDto {
  @IsString()
  itemId!: string;

  @IsNumber()
  @Min(0.001)
  quantity!: number;

  @IsDateString()
  movementDate!: string;

  @IsIn(['DISTRIBUTION', 'CONSOMMATION'])
  reason!: 'DISTRIBUTION' | 'CONSOMMATION';

  @IsOptional()
  @IsString()
  counterparty?: string;
}

@Controller('stocks')
@UseGuards(JwtAuthGuard)
export class StocksController {
  constructor(private readonly service: StocksService) {}

  @Post('items')
  createItem(@Body() dto: CreateStockItemDto, @CurrentUser() user: RequestUser) {
    return this.service.createItem(user.tenantId, dto);
  }

  @Get('items')
  listItems(@Query('entityId') entityId: string, @CurrentUser() user: RequestUser) {
    return this.service.listItems(user.tenantId, entityId);
  }

  @Get('movements')
  listMovements(
    @Query('entityId') entityId: string,
    @Query('itemId') itemId: string | undefined,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.listMovements(user.tenantId, entityId, itemId);
  }

  @Post('in')
  stockIn(@Body() dto: StockInDto, @CurrentUser() user: RequestUser) {
    return this.service.stockIn(user.tenantId, user.sub, dto);
  }

  @Post('out')
  stockOut(@Body() dto: StockOutDto, @CurrentUser() user: RequestUser) {
    return this.service.stockOut(user.tenantId, user.sub, dto);
  }

  @Get('report')
  report(@Query('entityId') entityId: string, @CurrentUser() user: RequestUser) {
    return this.service.stockReport(user.tenantId, entityId);
  }
}
