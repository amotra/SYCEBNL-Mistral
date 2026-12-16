import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { IsEnum, IsInt, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { EntitiesService } from './entities.service';

class CreateEntityDto {
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  name!: string;

  @IsEnum(['ASSOCIATION', 'ORDRE_PROFESSIONNEL', 'ONG_PROJET', 'FONDATION'])
  type!: 'ASSOCIATION' | 'ORDRE_PROFESSIONNEL' | 'ONG_PROJET' | 'FONDATION';

  @IsEnum(['NORMAL', 'SMT'])
  system!: 'NORMAL' | 'SMT';

  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  ninea?: string;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(12)
  fiscalYearEndMonth?: number;
}

@Controller('entities')
@UseGuards(JwtAuthGuard)
export class EntitiesController {
  constructor(private readonly entitiesService: EntitiesService) {}

  @Post()
  create(@Body() dto: CreateEntityDto, @CurrentUser() user: RequestUser) {
    return this.entitiesService.createEntity(user.tenantId, dto);
  }

  @Get()
  list(@CurrentUser() user: RequestUser) {
    return this.entitiesService.listEntities(user.tenantId);
  }

  @Get(':id')
  get(@Param('id') id: string, @CurrentUser() user: RequestUser) {
    return this.entitiesService.getEntity(user.tenantId, id);
  }
}
