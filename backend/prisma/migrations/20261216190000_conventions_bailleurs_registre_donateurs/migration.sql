-- AlterTable
ALTER TABLE "FundingGrant" ADD COLUMN     "category" TEXT NOT NULL DEFAULT 'AUTRE',
ADD COLUMN     "currency" TEXT NOT NULL DEFAULT 'XOF',
ADD COLUMN     "exchangeRate" DOUBLE PRECISION,
ADD COLUMN     "originalAmount" DOUBLE PRECISION;

-- CreateTable
CREATE TABLE "DonorRegistryEntry" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "ordinal" INTEGER NOT NULL,
    "receivedAt" TIMESTAMP(3) NOT NULL,
    "donorName" TEXT NOT NULL,
    "donorType" TEXT NOT NULL,
    "registrationNumber" TEXT,
    "domicile" TEXT,
    "country" TEXT,
    "email" TEXT,
    "nature" TEXT NOT NULL,
    "natureDetail" TEXT,
    "liberationMode" TEXT,
    "originalCurrency" TEXT,
    "originalAmount" DOUBLE PRECISION,
    "valorizationXof" DOUBLE PRECISION NOT NULL,
    "allocation" TEXT NOT NULL,
    "projectId" TEXT,
    "conventionRef" TEXT,
    "accountingPieceRef" TEXT,
    "pvReference" TEXT,
    "notarialActRef" TEXT,
    "acceptancePvRef" TEXT,
    "signatureName" TEXT,
    "createdByUserId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DonorRegistryEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "DonorRegistryEntry_tenantId_entityId_receivedAt_idx" ON "DonorRegistryEntry"("tenantId", "entityId", "receivedAt");

-- CreateIndex
CREATE UNIQUE INDEX "DonorRegistryEntry_tenantId_entityId_ordinal_key" ON "DonorRegistryEntry"("tenantId", "entityId", "ordinal");

