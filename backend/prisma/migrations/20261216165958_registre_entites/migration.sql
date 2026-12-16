-- CreateTable
CREATE TABLE "RegistryEntry" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "reference" TEXT NOT NULL,
    "entryDate" TIMESTAMP(3) NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "person" TEXT,
    "amount" DOUBLE PRECISION,
    "documentRef" TEXT,
    "createdByUserId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RegistryEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "RegistryEntry_tenantId_entityId_type_entryDate_idx" ON "RegistryEntry"("tenantId", "entityId", "type", "entryDate");

-- CreateIndex
CREATE UNIQUE INDEX "RegistryEntry_tenantId_entityId_reference_key" ON "RegistryEntry"("tenantId", "entityId", "reference");

