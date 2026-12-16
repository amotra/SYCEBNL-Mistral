-- CreateTable
CREATE TABLE "FundingGrant" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "donorId" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "grantNumber" TEXT NOT NULL,
    "totalAmount" DOUBLE PRECISION NOT NULL,
    "receivedAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "startDate" TIMESTAMP(3),
    "endDate" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FundingGrant_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "FundingGrant_tenantId_entityId_donorId_idx" ON "FundingGrant"("tenantId", "entityId", "donorId");

-- CreateIndex
CREATE INDEX "FundingGrant_tenantId_entityId_projectId_idx" ON "FundingGrant"("tenantId", "entityId", "projectId");

-- CreateIndex
CREATE UNIQUE INDEX "FundingGrant_tenantId_entityId_grantNumber_key" ON "FundingGrant"("tenantId", "entityId", "grantNumber");

