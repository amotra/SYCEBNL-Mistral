-- CreateEnum
CREATE TYPE "user_role" AS ENUM ('ADMIN', 'MANAGER', 'ACCOUNTANT', 'READONLY');

-- CreateEnum
CREATE TYPE "entity_type" AS ENUM ('ASSOCIATION', 'ORDRE_PROFESSIONNEL', 'ONG_PROJET', 'FONDATION');

-- CreateEnum
CREATE TYPE "accounting_system" AS ENUM ('NORMAL', 'SMT');

-- CreateEnum
CREATE TYPE "fiscal_year_status" AS ENUM ('OPEN', 'CLOSING', 'CLOSED');

-- CreateEnum
CREATE TYPE "period_status" AS ENUM ('OPEN', 'CLOSED');

-- CreateEnum
CREATE TYPE "account_nature" AS ENUM ('ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE', 'OFF_BALANCE', 'ANALYTIC');

-- CreateEnum
CREATE TYPE "statement_line" AS ENUM ('BILAN_ACTIF_IMMO', 'BILAN_ACTIF_CIRCULANT', 'BILAN_TRESORERIE_ACTIF', 'BILAN_FONDS_PROPRES', 'BILAN_FONDS_AFFECTES', 'BILAN_DETTES_FIN', 'BILAN_PASSIF_CIRCULANT', 'BILAN_TRESORERIE_PASSIF', 'CR_REVENUS', 'CR_CHARGES', 'CR_HAO', 'TER_RESSOURCES', 'TER_EMPLOIS', 'SMT_ACTIF', 'SMT_PASSIF', 'SMT_REVENUS', 'SMT_CHARGES', 'AUTRE');

-- CreateEnum
CREATE TYPE "journal_type" AS ENUM ('OPERATIONS_DIVERSES', 'BANQUE', 'CAISSE', 'ACHATS', 'VENTES', 'TRESORERIE', 'A_NOUVEAUX');

-- CreateEnum
CREATE TYPE "entry_status" AS ENUM ('DRAFT', 'VALIDATED');

-- CreateEnum
CREATE TYPE "donor_kind" AS ENUM ('BAILLEUR', 'DONATEUR', 'MEMBRE', 'ETAT', 'AUTRE');

-- CreateTable
CREATE TABLE "tenants" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tenants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "role" "user_role" NOT NULL DEFAULT 'ACCOUNTANT',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "entities" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "entity_type" NOT NULL,
    "system" "accounting_system" NOT NULL DEFAULT 'NORMAL',
    "currency" TEXT NOT NULL DEFAULT 'XOF',
    "country" TEXT NOT NULL DEFAULT 'CI',
    "city" TEXT,
    "address" TEXT,
    "fiscalYearEndMonth" INTEGER NOT NULL DEFAULT 12,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "entities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fiscal_years" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "status" "fiscal_year_status" NOT NULL DEFAULT 'OPEN',
    "closingState" JSONB,
    "closedAt" TIMESTAMP(3),
    "closedByUserId" TEXT,
    "previousFiscalYearId" TEXT,

    CONSTRAINT "fiscal_years_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "periods" (
    "id" TEXT NOT NULL,
    "fiscalYearId" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "status" "period_status" NOT NULL DEFAULT 'OPEN',
    "closedAt" TIMESTAMP(3),

    CONSTRAINT "periods_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "accounts" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "class" INTEGER NOT NULL,
    "nature" "account_nature" NOT NULL,
    "statement" "statement_line" NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "isSystem" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "accounts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "journals" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "type" "journal_type" NOT NULL,

    CONSTRAINT "journals_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "entries" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "fiscalYearId" TEXT NOT NULL,
    "periodId" TEXT NOT NULL,
    "journalId" TEXT NOT NULL,
    "entryDate" TIMESTAMP(3) NOT NULL,
    "pieceNumber" TEXT,
    "reference" TEXT,
    "description" TEXT NOT NULL,
    "status" "entry_status" NOT NULL DEFAULT 'DRAFT',
    "isClosing" BOOLEAN NOT NULL DEFAULT false,
    "isOpening" BOOLEAN NOT NULL DEFAULT false,
    "projectId" TEXT,
    "donorId" TEXT,
    "createdByUserId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "validatedAt" TIMESTAMP(3),
    "validatedByUserId" TEXT,

    CONSTRAINT "entries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "entry_lines" (
    "id" TEXT NOT NULL,
    "entryId" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "debit" DECIMAL(18,2) NOT NULL DEFAULT 0,
    "credit" DECIMAL(18,2) NOT NULL DEFAULT 0,

    CONSTRAINT "entry_lines_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "budgets" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "fiscalYearId" TEXT NOT NULL,
    "projectCode" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "amountBudget" DECIMAL(18,2) NOT NULL,
    "amountCommitment" DECIMAL(18,2) NOT NULL DEFAULT 0,
    "amountSpent" DECIMAL(18,2) NOT NULL DEFAULT 0,

    CONSTRAINT "budgets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "donors" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "kind" "donor_kind" NOT NULL DEFAULT 'BAILLEUR',
    "notes" TEXT,

    CONSTRAINT "donors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "projects" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "startDate" TIMESTAMP(3),
    "endDate" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audit_logs" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "userId" TEXT,
    "action" TEXT NOT NULL,
    "payload" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tenants_slug_key" ON "tenants"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "users_tenantId_email_key" ON "users"("tenantId", "email");

-- CreateIndex
CREATE UNIQUE INDEX "entities_tenantId_name_key" ON "entities"("tenantId", "name");

-- CreateIndex
CREATE INDEX "fiscal_years_tenantId_entityId_status_idx" ON "fiscal_years"("tenantId", "entityId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "fiscal_years_tenantId_entityId_code_key" ON "fiscal_years"("tenantId", "entityId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "periods_fiscalYearId_startDate_key" ON "periods"("fiscalYearId", "startDate");

-- CreateIndex
CREATE INDEX "accounts_tenantId_entityId_class_idx" ON "accounts"("tenantId", "entityId", "class");

-- CreateIndex
CREATE UNIQUE INDEX "accounts_tenantId_entityId_code_key" ON "accounts"("tenantId", "entityId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "journals_tenantId_entityId_code_key" ON "journals"("tenantId", "entityId", "code");

-- CreateIndex
CREATE INDEX "entries_tenantId_entityId_fiscalYearId_entryDate_idx" ON "entries"("tenantId", "entityId", "fiscalYearId", "entryDate");

-- CreateIndex
CREATE INDEX "entries_tenantId_status_idx" ON "entries"("tenantId", "status");

-- CreateIndex
CREATE INDEX "entry_lines_tenantId_accountId_idx" ON "entry_lines"("tenantId", "accountId");

-- CreateIndex
CREATE UNIQUE INDEX "budgets_tenantId_fiscalYearId_projectCode_label_key" ON "budgets"("tenantId", "fiscalYearId", "projectCode", "label");

-- CreateIndex
CREATE UNIQUE INDEX "donors_tenantId_entityId_code_key" ON "donors"("tenantId", "entityId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "projects_tenantId_entityId_code_key" ON "projects"("tenantId", "entityId", "code");

-- CreateIndex
CREATE INDEX "audit_logs_tenantId_createdAt_idx" ON "audit_logs"("tenantId", "createdAt");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entities" ADD CONSTRAINT "entities_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fiscal_years" ADD CONSTRAINT "fiscal_years_entityId_fkey" FOREIGN KEY ("entityId") REFERENCES "entities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fiscal_years" ADD CONSTRAINT "fiscal_years_previousFiscalYearId_fkey" FOREIGN KEY ("previousFiscalYearId") REFERENCES "fiscal_years"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "periods" ADD CONSTRAINT "periods_fiscalYearId_fkey" FOREIGN KEY ("fiscalYearId") REFERENCES "fiscal_years"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts" ADD CONSTRAINT "accounts_entityId_fkey" FOREIGN KEY ("entityId") REFERENCES "entities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "journals" ADD CONSTRAINT "journals_entityId_fkey" FOREIGN KEY ("entityId") REFERENCES "entities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entries" ADD CONSTRAINT "entries_fiscalYearId_fkey" FOREIGN KEY ("fiscalYearId") REFERENCES "fiscal_years"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entries" ADD CONSTRAINT "entries_periodId_fkey" FOREIGN KEY ("periodId") REFERENCES "periods"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entries" ADD CONSTRAINT "entries_journalId_fkey" FOREIGN KEY ("journalId") REFERENCES "journals"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entries" ADD CONSTRAINT "entries_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entries" ADD CONSTRAINT "entries_donorId_fkey" FOREIGN KEY ("donorId") REFERENCES "donors"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entry_lines" ADD CONSTRAINT "entry_lines_entryId_fkey" FOREIGN KEY ("entryId") REFERENCES "entries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entry_lines" ADD CONSTRAINT "entry_lines_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "accounts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "budgets" ADD CONSTRAINT "budgets_fiscalYearId_fkey" FOREIGN KEY ("fiscalYearId") REFERENCES "fiscal_years"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "donors" ADD CONSTRAINT "donors_entityId_fkey" FOREIGN KEY ("entityId") REFERENCES "entities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_entityId_fkey" FOREIGN KEY ("entityId") REFERENCES "entities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
