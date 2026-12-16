-- CreateTable
CREATE TABLE "Employee" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "position" TEXT,
    "grossMonthlySalary" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "hireDate" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Employee_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PayrollPeriod" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "month" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "entryId" TEXT,
    "paymentEntryId" TEXT,
    "socialEntryId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PayrollPeriod_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Payslip" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "periodId" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "grossSalary" DOUBLE PRECISION NOT NULL,
    "cnssEmployee" DOUBLE PRECISION NOT NULL,
    "cnssEmployer" DOUBLE PRECISION NOT NULL,
    "its" DOUBLE PRECISION NOT NULL,
    "netSalary" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "Payslip_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Employee_tenantId_entityId_idx" ON "Employee"("tenantId", "entityId");

-- CreateIndex
CREATE UNIQUE INDEX "Employee_tenantId_entityId_code_key" ON "Employee"("tenantId", "entityId", "code");

-- CreateIndex
CREATE INDEX "PayrollPeriod_tenantId_entityId_status_idx" ON "PayrollPeriod"("tenantId", "entityId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "PayrollPeriod_tenantId_entityId_code_key" ON "PayrollPeriod"("tenantId", "entityId", "code");

-- CreateIndex
CREATE INDEX "Payslip_tenantId_periodId_idx" ON "Payslip"("tenantId", "periodId");

-- CreateIndex
CREATE UNIQUE INDEX "Payslip_tenantId_periodId_employeeId_key" ON "Payslip"("tenantId", "periodId", "employeeId");

-- AddForeignKey
ALTER TABLE "Payslip" ADD CONSTRAINT "Payslip_periodId_fkey" FOREIGN KEY ("periodId") REFERENCES "PayrollPeriod"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Payslip" ADD CONSTRAINT "Payslip_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

