import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { IsBoolean, IsDateString, IsEmail, IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { MembersService } from './members.service';

class CreateMemberDto {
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
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsDateString()
  admissionDate?: string;
}

class UpdateMemberDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  firstName?: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  lastName?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

class CreateContributionDto {
  @IsString()
  entityId!: string;

  @IsString()
  memberId!: string;

  @IsString()
  @MinLength(2)
  label!: string;

  @IsNumber()
  @Min(0.01)
  amount!: number;

  @IsOptional()
  @IsString()
  revenueAccountCode?: string;

  @IsOptional()
  @IsString()
  paymentAccountCode?: string;

  @IsOptional()
  @IsString()
  receiptNumber?: string;

  @IsOptional()
  @IsDateString()
  receivedAt?: string;
}

@Controller('members')
@UseGuards(JwtAuthGuard)
export class MembersController {
  constructor(private readonly service: MembersService) {}

  @Post()
  createMember(@Body() dto: CreateMemberDto, @CurrentUser() user: RequestUser) {
    return this.service.createMember(user.tenantId, dto);
  }

  @Get()
  listMembers(
    @Query('entityId') entityId: string,
    @Query('activeOnly') activeOnly: string | undefined,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.listMembers(user.tenantId, entityId, activeOnly === 'true');
  }

  @Patch(':id')
  updateMember(@Param('id') id: string, @Body() dto: UpdateMemberDto, @CurrentUser() user: RequestUser) {
    return this.service.updateMember(user.tenantId, id, dto);
  }

  @Post('contributions')
  createContribution(@Body() dto: CreateContributionDto, @CurrentUser() user: RequestUser) {
    return this.service.createContribution(user.tenantId, user.sub, dto);
  }

  @Get('contributions')
  listContributions(
    @Query('entityId') entityId: string,
    @Query('memberId') memberId: string | undefined,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.listContributions(user.tenantId, entityId, memberId);
  }

  @Get('contributions/report')
  contributionsReport(
    @Query('entityId') entityId: string,
    @Query('fiscalYearId') fiscalYearId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.contributionsReport(user.tenantId, entityId, fiscalYearId);
  }
}
