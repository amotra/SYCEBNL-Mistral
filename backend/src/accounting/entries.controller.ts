import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { CreateEntryInput, EntriesService } from './entries.service';

class EntryLineDto {
  @IsString()
  @MinLength(2)
  accountCode!: string;

  @IsString()
  @MinLength(1)
  label!: string;

  @IsNumber()
  @Min(0)
  debit: number = 0;

  @IsNumber()
  @Min(0)
  credit: number = 0;
}

class CreateEntryDto implements CreateEntryInput {
  @IsString()
  entityId!: string;

  @IsString()
  @MinLength(2)
  journalCode!: string;

  @IsDateString()
  entryDate!: string;

  @IsString()
  @MinLength(3)
  description!: string;

  @IsOptional()
  @IsString()
  pieceNumber?: string;

  @IsOptional()
  @IsString()
  reference?: string;

  @IsOptional()
  @IsString()
  projectId?: string;

  @IsOptional()
  @IsString()
  donorId?: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => EntryLineDto)
  lines!: EntryLineDto[];
}

@Controller('entries')
@UseGuards(JwtAuthGuard)
export class EntriesController {
  constructor(private readonly entries: EntriesService) {}

  @Post()
  create(@Body() dto: CreateEntryDto, @CurrentUser() user: RequestUser) {
    return this.entries.createEntry(user.tenantId, user.sub, dto);
  }

  @Post('validate-and-post')
  createAndValidate(
    @Body() dto: CreateEntryDto,
    @CurrentUser() user: RequestUser,
  ) {
    return this.entries.createEntry(user.tenantId, user.sub, dto, {
      status: 'VALIDATED',
    });
  }

  @Post(':id/validate')
  validate(@Param('id') id: string, @CurrentUser() user: RequestUser) {
    return this.entries.validateEntry(user.tenantId, user.sub, id);
  }

  @Delete(':id')
  deleteDraft(@Param('id') id: string, @CurrentUser() user: RequestUser) {
    return this.entries.deleteDraft(user.tenantId, id);
  }

  @Get()
  list(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @Query('journalCode') journalCode: string,
    @Query('status') status: 'DRAFT' | 'VALIDATED',
    @Query('from') from: string,
    @Query('to') to: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.entries.listEntries(user.tenantId, {
      entityId,
      fiscalYearId,
      journalCode,
      status,
      from,
      to,
    });
  }
}
