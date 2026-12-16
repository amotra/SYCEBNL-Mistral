import { Module } from '@nestjs/common';
import { GrantsController } from './grants.controller';
import { DonorRegistryController } from './donor-registry.controller';
import { GrantsService } from './grants.service';
import { DonorRegistryService } from './donor-registry.service';

@Module({
  controllers: [GrantsController, DonorRegistryController],
  providers: [GrantsService, DonorRegistryService],
})
export class GrantsModule {}
