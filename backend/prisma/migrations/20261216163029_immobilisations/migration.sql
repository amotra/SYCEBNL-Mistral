-- CreateTable
CREATE TABLE "fixed_assets" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "accountCode" TEXT NOT NULL,
    "category" TEXT NOT NULL DEFAULT 'MATERIEL',
    "acquisitionDate" TIMESTAMP(3) NOT NULL,
    "amount" DECIMAL(18,2) NOT NULL,
    "usefulLifeYears" INTEGER NOT NULL DEFAULT 5,
    "donorId" TEXT,
    "projectId" TEXT,
    "status" TEXT NOT NULL DEFAULT 'IN_SERVICE',
    "disposalDate" TIMESTAMP(3),
    "disposalAmount" DECIMAL(18,2),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fixed_assets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "amortization_entries" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "fiscalYearId" TEXT NOT NULL,
    "assetId" TEXT NOT NULL,
    "amount" DECIMAL(18,2) NOT NULL,
    "entryId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "amortization_entries_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "fixed_assets_tenantId_entityId_status_idx" ON "fixed_assets"("tenantId", "entityId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "fixed_assets_tenantId_entityId_code_key" ON "fixed_assets"("tenantId", "entityId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "amortization_entries_tenantId_fiscalYearId_assetId_key" ON "amortization_entries"("tenantId", "fiscalYearId", "assetId");

