import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { EntitiesModule } from './entities/entities.module';
import { AccountingModule } from './accounting/accounting.module';
import { ReportingModule } from './reporting/reporting.module';
import { MembersModule } from './membres/members.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    EntitiesModule,
    AccountingModule,
    ReportingModule,
    MembersModule,
  ],
})
export class AppModule {}
