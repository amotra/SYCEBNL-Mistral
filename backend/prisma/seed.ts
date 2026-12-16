import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seed : le plan de comptes SYCEBNL est installé par entité');
  console.log('via POST /api/entities (PlanComptableService.installPlan).');
  console.log('Aucune donnée globale à insérer : le système est multi-tenant.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
