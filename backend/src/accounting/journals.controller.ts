import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JournalType } from '@prisma/client';
import { IsIn, IsString, MaxLength, MinLength } from 'class-validator';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { JournalsService } from './journals.service';

class CreateJournalDto {
  @IsString()
  @MinLength(2)
  @MaxLength(8)
  code!: string;

  @IsString()
  @MinLength(3)
  label!: string;

  @IsIn(['OPERATIONS_DIVERSES', 'BANQUE', 'CAISSE', 'ACHATS', 'VENTES', 'TRESORERIE', 'A_NOUVEAUX'])
  type!: string;
}

@Controller('journals')
@UseGuards(JwtAuthGuard)
export class JournalsController {
  constructor(private readonly journals: JournalsService) {}

  @Get()
  list(@Query('entityId') entityId: string, @CurrentUser() user: RequestUser) {
    return this.journals.listJournals(user.tenantId, entityId);
  }

  @Post()
  create(
    @Body() dto: CreateJournalDto & { entityId: string },
    @CurrentUser() user: RequestUser,
  ) {
    return this.journals.createJournal(user.tenantId, dto.entityId, {
      code: dto.code,
      label: dto.label,
      type: dto.type as JournalType,
    });
  }
}
