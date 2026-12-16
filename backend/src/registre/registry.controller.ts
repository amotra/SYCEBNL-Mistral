import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
  Param,
  Patch,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import { IsDateString, IsIn, IsNumber, IsOptional, IsString, MinLength } from 'class-validator';
import type { Response } from 'express';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { REGISTRY_ENTRY_TYPES, RegistryService } from './registry.service';

class CreateRegistryEntryDto {
  @IsString()
  entityId!: string;

  @IsIn(REGISTRY_ENTRY_TYPES)
  type!: string;

  @IsString()
  @MinLength(1)
  reference!: string;

  @IsDateString()
  entryDate!: string;

  @IsString()
  @MinLength(2)
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  person?: string;

  @IsOptional()
  @IsNumber()
  amount?: number;

  @IsOptional()
  @IsString()
  documentRef?: string;
}

class UpdateRegistryEntryDto {
  @IsOptional()
  @IsIn(REGISTRY_ENTRY_TYPES)
  type?: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  reference?: string;

  @IsOptional()
  @IsDateString()
  entryDate?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  person?: string;

  @IsOptional()
  @IsNumber()
  amount?: number;

  @IsOptional()
  @IsString()
  documentRef?: string;
}

class RegistryFilterDto {
  @IsString()
  entityId!: string;

  @IsOptional()
  @IsIn(REGISTRY_ENTRY_TYPES)
  type?: string;

  @IsOptional()
  @IsDateString()
  from?: string;

  @IsOptional()
  @IsDateString()
  to?: string;
}

@Controller('registry')
@UseGuards(JwtAuthGuard)
export class RegistryController {
  constructor(private readonly service: RegistryService) {}

  @Post()
  create(@Body() dto: CreateRegistryEntryDto, @CurrentUser() user: RequestUser) {
    return this.service.createEntry(user.tenantId, user.sub, dto as never);
  }

  @Get()
  list(@Query() query: RegistryFilterDto, @CurrentUser() user: RequestUser) {
    return this.service.listEntries(user.tenantId, query as never);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateRegistryEntryDto,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.updateEntry(user.tenantId, user.sub, id, dto as never);
  }

  @Delete(':id')
  delete(@Param('id') id: string, @CurrentUser() user: RequestUser) {
    return this.service.deleteEntry(user.tenantId, id);
  }

  @Get('export')
  @Header('Content-Type', 'text/csv; charset=utf-8')
  async exportCsv(@Query() query: RegistryFilterDto, @CurrentUser() user: RequestUser, @Res() res: Response) {
    const csv = await this.service.exportCsv(user.tenantId, query as never);
    res.setHeader('Content-Disposition', 'attachment; filename="registre-entite.csv"');
    res.send(csv);
  }
}
