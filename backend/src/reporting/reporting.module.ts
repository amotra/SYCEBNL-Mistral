import { Module } from '@nestjs/common';
import { ReportingController } from './reporting.controller';
import { ReportingService } from './reporting.service';
import { AnnexesService } from './annexes.service';
import { DashboardService } from './dashboard.service';
import { ExportsService } from './exports.service';

@Module({
  controllers: [ReportingController],
  providers: [ReportingService, AnnexesService, DashboardService, ExportsService],
})
export class ReportingModule {}
