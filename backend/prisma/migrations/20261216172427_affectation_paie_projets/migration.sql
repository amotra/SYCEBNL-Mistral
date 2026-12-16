-- CreateTable
CREATE TABLE "PayslipAllocation" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "payslipId" TEXT NOT NULL,
    "projectId" TEXT,
    "donorId" TEXT,
    "percentage" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "PayslipAllocation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PayslipAllocation_tenantId_payslipId_idx" ON "PayslipAllocation"("tenantId", "payslipId");

-- AddForeignKey
ALTER TABLE "PayslipAllocation" ADD CONSTRAINT "PayslipAllocation_payslipId_fkey" FOREIGN KEY ("payslipId") REFERENCES "Payslip"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

