import { Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { ClosingService } from './closing.service';

@Controller('closing')
@UseGuards(JwtAuthGuard)
export class ClosingController {
  constructor(private readonly closing: ClosingService) {}

  @Get(':fiscalYearId/checklist')
  checklist(@Param('fiscalYearId') fiscalYearId: string, @CurrentUser() user: RequestUser) {
    return this.closing.checklist(user.tenantId, fiscalYearId);
  }

  @Post(':fiscalYearId/run')
  run(@Param('fiscalYearId') fiscalYearId: string, @CurrentUser() user: RequestUser) {
    return this.closing.runClosing(user.tenantId, user.sub, fiscalYearId);
  }
}
