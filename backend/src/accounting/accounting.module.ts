import { Module } from '@nestjs/common';
import { PlanComptableService } from './plan-comptable.service';
import { JournalsService } from './journals.service';
import { FiscalYearsService } from './fiscal-years.service';
import { FiscalYearsController } from './fiscal-years.controller';
import { EntriesService } from './entries.service';
import { EntriesController } from './entries.controller';
import { ClosingService } from './closing.service';
import { ClosingController } from './closing.controller';
import { JournalsController } from './journals.controller';
import { AccountsController } from './accounts.controller';

@Module({
  controllers: [FiscalYearsController, EntriesController, ClosingController, JournalsController, AccountsController],
  providers: [PlanComptableService, JournalsService, FiscalYearsService, EntriesService, ClosingService],
  exports: [PlanComptableService, JournalsService],
})
export class AccountingModule {}
