import { PrismaClient } from '@prisma/client';
import { PLAN_COMPTABLE_SYCEBNL } from '../src/accounting/data/plan-comptable-sycebnl';
import { statementLineFor } from '../src/accounting/statement-mapping';

const prisma = new PrismaClient();
const natureByClass: Record<number, 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE' | 'ANALYTIC'> = {
  1: 'LIABILITY', 2: 'ASSET', 3: 'ASSET', 4: 'LIABILITY', 5: 'ASSET', 6: 'EXPENSE', 7: 'REVENUE', 8: 'EXPENSE', 9: 'ANALYTIC',
};
async function main() {
  const entities = await prisma.entity.findMany({ select: { tenantId: true, id: true } });
  for (const e of entities) {
    const res = await prisma.account.createMany({
      data: PLAN_COMPTABLE_SYCEBNL.map((a) => ({
        tenantId: e.tenantId, entityId: e.id, code: a.code, label: a.label, class: a.class,
        nature: natureByClass[a.class], statement: statementLineFor(a.code), isSystem: true,
      })),
      skipDuplicates: true,
    });
    console.log(e.id, 'ajoutés:', res.count);
  }
}
main().finally(() => prisma.$disconnect());
