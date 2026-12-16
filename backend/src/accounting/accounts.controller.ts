import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { RequestUser } from '../auth/jwt-auth.guard';
import { PlanComptableService } from './plan-comptable.service';

@Controller('accounts')
@UseGuards(JwtAuthGuard)
export class AccountsController {
  constructor(private readonly planComptable: PlanComptableService) {}

  @Get()
  list(
    @Query('entityId') entityId: string,
    @Query('class') classFilter: string,
    @CurrentUser() user: RequestUser,
  ) {
    const cls = classFilter ? Number(classFilter) : undefined;
    return this.planComptable.listAccounts(
      user.tenantId,
      entityId,
      Number.isInteger(cls) ? cls : undefined,
    );
  }

  @Get('search')
  search(
    @Query('entityId') entityId: string,
    @Query('q') query: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.planComptable.searchAccounts(user.tenantId, entityId, query ?? '');
  }
}
