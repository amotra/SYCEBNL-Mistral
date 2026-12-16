import { Module } from '@nestjs/common';
import { ReportingController } from './reporting.controller';
import { ReportingService } from './reporting.service';
import { AnnexesService } from './annexes.service';

@Module({
  controllers: [ReportingController],
  providers: [ReportingService, AnnexesService],
})
export class ReportingModule {}
