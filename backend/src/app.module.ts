import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { EntitiesModule } from './entities/entities.module';
import { AccountingModule } from './accounting/accounting.module';
import { ReportingModule } from './reporting/reporting.module';
import { ImmobilisationsModule } from './immobilisations/immobilisations.module';
import { PurchasesModule } from './achats/purchases.module';

import { SalesModule } from './ventes/sales.module';

import { StocksModule } from './stocks/stocks.module';

import { PayrollModule } from './paie/payroll.module';

import { GrantsModule } from './projets/grants.module';

import { RegistryModule } from './registre/registry.module';

import { MembersModule } from './membres/members.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    EntitiesModule,
    AccountingModule,
    ReportingModule,
    ImmobilisationsModule,
    PurchasesModule,

    SalesModule,

    StocksModule,

    PayrollModule,

    GrantsModule,

    RegistryModule,

    MembersModule,
  ],
})
export class AppModule {}
