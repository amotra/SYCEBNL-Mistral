import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { lastValueFrom, Observable } from 'rxjs';

export interface EntityDto {
  id: string;
  name: string;
  type: string;
  system: string;
  currency: string;
  country: string;
}

export interface FiscalYearDto {
  id: string;
  code: string;
  startDate: string;
  endDate: string;
  status: string;
  periods: Array<{ id: string; startDate: string; endDate: string; status: string }>;
}

export interface EntryLineDto {
  accountCode: string;
  label: string;
  debit: number;
  credit: number;
}

export interface EntryDto {
  id: string;
  entryDate: string;
  description: string;
  pieceNumber?: string;
  status: string;
  isClosing: boolean;
  journal: { code: string; label: string };
  lines: Array<EntryLineDto & { account: { code: string; label: string } }>;
}

export interface ChecklistDto {
  fiscalYearCode: string;
  status: string;
  drafts: number;
  openPeriods: number;
  resultatNet: number;
  ready: boolean;
  checks: Array<{ label: string; ok: boolean; blocking?: boolean }>;
}

export interface FixedAssetDto {
  id: string; code: string; label: string; accountCode: string; category: string;
  acquisitionDate: string; amount: number; usefulLifeYears: number;
  donorId: string | null; projectId: string | null; status: string;
  disposalDate: string | null; disposalAmount: number | null;
}

export interface ScheduleRowDto { year: number; startDate: string; endDate: string; baseAmount: number; amortization: number; cumulative: number; netValue: number; }

export interface SupplierDto { id: string; code: string; name: string; contactEmail: string | null; accountCode: string; isActive: boolean; }
export interface ClientDto { id: string; code: string; name: string; contactEmail: string | null; accountCode: string; isActive: boolean; }
export interface PurchaseInvoiceDto {
  id: string; supplierId: string; invoiceNumber: string; invoiceDate: string; dueDate: string | null;
  totalHT: number; totalTTC: number; status: string; paidAmount: number; paidAt: string | null;
  supplier?: { name: string }; lines?: Array<{ accountCode: string; label: string; amount: number }>;
}
export interface ClientInvoiceDto {
  id: string; clientId: string; invoiceNumber: string; invoiceDate: string; dueDate: string | null;
  totalHT: number; totalTTC: number; status: string; paidAmount: number; paidAt: string | null;
  client?: { name: string }; lines?: Array<{ accountCode: string; label: string; amount: number }>;
}

export interface StockItemDto { id: string; code: string; label: string; stockAccountCode: string; unit: string; quantity: number; unitCost: number; isActive: boolean; }
export interface StockMovementDto {
  id: string; itemId: string; type: string; reason: string; quantity: number; unitCost: number;
  totalValue: number; movementDate: string; counterparty: string | null;
  item?: { code: string; label: string; unit: string };
}

export interface EmployeeDto { id: string; code: string; firstName: string; lastName: string; position: string | null; grossMonthlySalary: number; hireDate: string | null; isActive: boolean; }
export interface PayrollPeriodDto {
  id: string; code: string; year: number; month: number; status: string;
  entryId: string | null; paymentEntryId: string | null; socialEntryId: string | null;
}
export interface PayslipDto { id: string; employeeId: string; grossSalary: number; cnssEmployee: number; cnssEmployer: number; its: number; netSalary: number; employee?: { code: string; firstName: string; lastName: string }; }
export interface PayrollAllocationDto { projectId?: string; donorId?: string; percentage: number; }

export interface ProjectDto { id: string; code: string; name: string; startDate: string | null; endDate: string | null; isActive: boolean; }
export interface DonorDto { id: string; code: string; name: string; kind: string; }
export interface FundingGrantDto {
  id: string; grantNumber: string; category: string; currency: string; originalAmount: number | null;
  exchangeRate: number | null; totalAmount: number; receivedAmount: number; status: string;
  donorId: string; projectId: string; startDate: string | null; endDate: string | null;
}
export interface DonorRegistryEntryDto {
  id: string; ordinal: number; receivedAt: string; donorName: string; donorType: string;
  registrationNumber: string | null; domicile: string | null; country: string | null; email: string | null;
  nature: string; natureDetail: string | null; liberationMode: string | null; originalCurrency: string | null;
  originalAmount: number | null; valorizationXof: number; allocation: string; projectId: string | null;
  conventionRef: string | null; accountingPieceRef: string | null; signatureName: string | null;
}

export interface MemberDto { id: string; code: string; firstName: string; lastName: string; email: string | null; phone: string | null; category: string; admissionDate: string | null; isActive: boolean; }
export interface MemberContributionDto {
  id: string; memberId: string; label: string; amount: number; receiptNumber: string | null;
  receivedAt: string | null; member?: { code: string; firstName: string; lastName: string };
}

export interface RegistryEntryDto {
  id: string; type: string; reference: string; entryDate: string; title: string;
  description: string | null; person: string | null; amount: number | null; documentRef: string | null;
}

export interface DashboardKpisDto {
  entity: { id: string; name: string; type: string; system: string; currency: string };
  fiscalYear: { id: string; code: string; startDate: string; endDate: string };
  kpis: {
    produits: number; charges: number; resultatNet: number; tresorerie: number;
    creances: number; dettesFournisseurs: number; fondsDedies: number;
    immobilisationsNet: number; equilibre: number;
  };
  payroll: { effectif: number; masseSalariale: number; coutEmployeur: number };
  dons: { count: number; total: number };
  budget: { lignes: number; totalBudget: number; totalSpent: number; tauxExecution: number | null };
  chargesParClasse: Array<{ classe: string; montant: number }>;
  produitsParClasse: Array<{ classe: string; montant: number }>;
  derniersMouvements: Array<{ id: string; date: string; description: string; piece: string | null; journal: string }>;
}

export interface AnnexeHeader {
  id: string; name: string; type: string; system?: string; ninea: string | null;
  address: string | null; country: string; city?: string | null;
}

export interface AnnexesDto {
  entity: AnnexeHeader;
  fiscalYear: { id: string; code: string; startDate: string; endDate: string };
  immobilisations: { lignes: Array<{ code: string; label: string; brut: number; amortissements: number; net: number }>; detail: unknown[]; totaux: { brut: number; amortissements: number; net: number } };
  amortissementsExercice: { lignes: Array<{ code: string; label: string; accountCode: string; dotation: number; entryId: string | null }>; total: number };
  creancesDettes: {
    creances: Array<{ code: string; label: string; net: number }>;
    dettes: Array<{ code: string; label: string; net: number }>;
    personnel: Array<{ code: string; label: string; net: number }>;
    etat: Array<{ code: string; label: string; net: number }>;
    totaux: { creances: number; dettes: number };
  };
  fondsDedies: {
    comptes: Array<{ code: string; label: string; net: number }>;
    parBailleur: Array<{ code: string; name: string; montant: number }>;
    total: number;
  };
  tresorerie: { comptes: Array<{ code: string; label: string; net: number }>; total: number };
  masseSalariale: {
    periodes: string[]; effectif: number; brut: number; cnssEmployee: number; cnssEmployer: number;
    its: number; net: number; coutEmployeur: number;
  };
  donsRecus: { count: number; parNature: Array<{ nature: string; montant: number }>; total: number };
}

export interface AnnexesSmtDto {
  entity: AnnexeHeader;
  fiscalYear: { id: string; code: string; startDate: string; endDate: string };
  tresorerieFinExercice: number;
  livreTresorerie: Array<{ date: string; piece: string | null; description: string; entree: number; sortie: number }>;
  creances: Array<{ code: string; label: string; net: number }>;
  dettes: Array<{ code: string; label: string; net: number }>;
  fonds: Array<{ code: string; label: string; net: number }>;
}

export interface RapportBailleurDto {
  entete: {
    entity: { name: string; ninea: string | null; address: string | null; country: string };
    bailleur: { name: string; code: string; kind: string };
    exercice: { code: string; startDate: string; endDate: string };
    titre: string;
  };
  conventions: Array<{ grantNumber: string; category: string; currency: string; originalAmount: number | null; exchangeRate: number | null; totalAmount: number; received: number; status: string }>;
  synthese: { totalEngage: number; fondsRecus: number; totalDepense: number; solde: number; tauxExecution: number | null };
  depensesParNature: Array<{ code: string; label: string; montant: number }>;
  depensesParProjet: Array<{ code: string; name: string; montant: number }>;
  chronologie: Array<{ date: string; piece: string | null; description: string; projet: string | null; montant: number }>;
  signatures: string[];
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);

  entities(): Observable<EntityDto[]> {
    return this.http.get<EntityDto[]>('/api/entities');
  }

  createEntity(input: Partial<EntityDto> & { name: string; type: string; system: string }) {
    return this.http.post<EntityDto>('/api/entities', input);
  }

  fiscalYears(entityId: string): Observable<FiscalYearDto[]> {
    return this.http.get<FiscalYearDto[]>('/api/fiscal-years', {
      params: { entityId },
    });
  }

  createFiscalYear(input: { entityId: string; code: string; startDate: string; endDate: string }) {
    return this.http.post<FiscalYearDto>('/api/fiscal-years', input);
  }

  closePeriod(periodId: string) {
    return this.http.post(`/api/fiscal-years/periods/${periodId}/close`, {});
  }

  entries(filters: { entityId: string; fiscalYearId: string; journalCode?: string }): Observable<EntryDto[]> {
    let params = new HttpParams({ fromObject: { ...filters } });
    return this.http.get<EntryDto[]>('/api/entries', { params });
  }

  createEntry(input: Record<string, unknown>, validate: boolean) {
    const path = validate ? '/api/entries/validate-and-post' : '/api/entries';
    return this.http.post<EntryDto>(path, input);
  }

  validateEntry(id: string) {
    return this.http.post<EntryDto>(`/api/entries/${id}/validate`, {});
  }

  deleteEntry(id: string) {
    return this.http.delete(`/api/entries/${id}`);
  }

  accounts(entityId: string, query: string) {
    return this.http.get<Array<{ id: string; code: string; label: string }>>(
      '/api/accounts/search',
      { params: { entityId, q: query } },
    );
  }

  journals(entityId: string) {
    return this.http.get<Array<{ code: string; label: string }>>('/api/journals', {
      params: { entityId },
    });
  }

  checklist(fiscalYearId: string): Observable<ChecklistDto> {
    return this.http.get<ChecklistDto>(`/api/closing/${fiscalYearId}/checklist`);
  }

  runClosing(fiscalYearId: string) {
    return this.http.post<{ closingState: Record<string, unknown> }>(
      `/api/closing/${fiscalYearId}/run`,
      {},
    );
  }

  report<T>(name: string, entityId: string, fiscalYearId: string): Observable<T> {
    return this.http.get<T>(`/api/reports/${name}`, {
      params: { entityId, fiscalYearId },
    });
  }

  // ===== Dashboard & exports =====
  dashboardKpis(entityId: string, fiscalYearId: string): Observable<DashboardKpisDto> {
    return this.http.get<DashboardKpisDto>('/api/reports/dashboard', { params: { entityId, fiscalYearId } });
  }

  async downloadReport(format: 'pdf' | 'excel', entityId: string, fiscalYearId: string, name?: string, donorId?: string) {
    const params: Record<string, string> = { entityId, fiscalYearId };
    if (name) params['name'] = name;
    if (donorId) params['donorId'] = donorId;
    const res = await lastValueFrom(
      this.http.get(`/api/reports/${format}`, { params, responseType: 'arraybuffer' }),
    );
    return res as ArrayBuffer;
  }

  saveFile(content: ArrayBuffer, filename: string, mime: string) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ===== États financiers détaillés =====
  annexes(entityId: string, fiscalYearId: string): Observable<AnnexesDto> {
    return this.http.get<AnnexesDto>('/api/reports/annexes', { params: { entityId, fiscalYearId } });
  }

  annexesSmt(entityId: string, fiscalYearId: string): Observable<AnnexesSmtDto> {
    return this.http.get<AnnexesSmtDto>('/api/reports/annexes-smt', { params: { entityId, fiscalYearId } });
  }

  rapportBailleurFormate(entityId: string, donorId: string, fiscalYearId: string): Observable<RapportBailleurDto> {
    return this.http.get<RapportBailleurDto>('/api/reports/bailleur-formate', { params: { entityId, donorId, fiscalYearId } });
  }

  // ===== Immobilisations =====
  assets(entityId: string): Observable<FixedAssetDto[]> {
    return this.http.get<FixedAssetDto[]>('/api/assets', { params: { entityId } });
  }

  createAsset(input: Record<string, unknown>) {
    return this.http.post<FixedAssetDto>('/api/assets', input);
  }

  assetSchedule(id: string): Observable<ScheduleRowDto[]> {
    return this.http.get<ScheduleRowDto[]>(`/api/assets/${id}/schedule`);
  }

  disposeAsset(id: string, input: { disposalDate: string; disposalAmount: number; paymentAccountCode: string }) {
    return this.http.post(`/api/assets/${id}/disposal`, input);
  }

  runAmortizations(input: { entityId: string; fiscalYearId: string }) {
    return this.http.post('/api/assets/amortizations/run', input);
  }

  // ===== Achats / fournisseurs =====
  suppliers(entityId: string): Observable<SupplierDto[]> {
    return this.http.get<SupplierDto[]>('/api/purchases/suppliers', { params: { entityId } });
  }

  createSupplier(input: Record<string, unknown>) {
    return this.http.post<SupplierDto>('/api/purchases/suppliers', input);
  }

  purchaseInvoices(entityId: string): Observable<PurchaseInvoiceDto[]> {
    return this.http.get<PurchaseInvoiceDto[]>('/api/purchases/invoices', { params: { entityId } });
  }

  createPurchaseInvoice(input: Record<string, unknown>) {
    return this.http.post<PurchaseInvoiceDto>('/api/purchases/invoices', input);
  }

  validatePurchaseInvoice(id: string) {
    return this.http.post<PurchaseInvoiceDto>(`/api/purchases/invoices/${id}/validate`, {});
  }

  payPurchaseInvoice(id: string, input: { paymentDate: string; amount: number; paymentAccountCode: string }) {
    return this.http.post(`/api/purchases/invoices/${id}/pay`, input);
  }

  purchaseAging(entityId: string) {
    return this.http.get<Record<string, unknown>>('/api/purchases/aging', { params: { entityId } });
  }

  // ===== Ventes / clients =====
  clients(entityId: string): Observable<ClientDto[]> {
    return this.http.get<ClientDto[]>('/api/sales/clients', { params: { entityId } });
  }

  createClient(input: Record<string, unknown>) {
    return this.http.post<ClientDto>('/api/sales/clients', input);
  }

  salesInvoices(entityId: string): Observable<ClientInvoiceDto[]> {
    return this.http.get<ClientInvoiceDto[]>('/api/sales/invoices', { params: { entityId } });
  }

  createSalesInvoice(input: Record<string, unknown>) {
    return this.http.post<ClientInvoiceDto>('/api/sales/invoices', input);
  }

  validateSalesInvoice(id: string) {
    return this.http.post<ClientInvoiceDto>(`/api/sales/invoices/${id}/validate`, {});
  }

  paySalesInvoice(id: string, input: { paymentDate: string; amount: number; paymentAccountCode: string }) {
    return this.http.post(`/api/sales/invoices/${id}/pay`, input);
  }

  // ===== Stocks & dons en nature =====
  stockItems(entityId: string): Observable<StockItemDto[]> {
    return this.http.get<StockItemDto[]>('/api/stocks/items', { params: { entityId } });
  }

  createStockItem(input: Record<string, unknown>) {
    return this.http.post<StockItemDto>('/api/stocks/items', input);
  }

  stockMovements(entityId: string): Observable<StockMovementDto[]> {
    return this.http.get<StockMovementDto[]>('/api/stocks/movements', { params: { entityId } });
  }

  stockIn(input: Record<string, unknown>) {
    return this.http.post('/api/stocks/in', input);
  }

  stockOut(input: Record<string, unknown>) {
    return this.http.post('/api/stocks/out', input);
  }

  stockReport(entityId: string, fiscalYearId?: string) {
    return this.http.get<Record<string, unknown>>('/api/stocks/report', {
      params: fiscalYearId ? { entityId, fiscalYearId } : { entityId },
    });
  }

  // ===== Paie / RH =====
  employees(entityId: string): Observable<EmployeeDto[]> {
    return this.http.get<EmployeeDto[]>('/api/payroll/employees', { params: { entityId } });
  }

  createEmployee(input: Record<string, unknown>) {
    return this.http.post<EmployeeDto>('/api/payroll/employees', input);
  }

  payrollPeriods(entityId: string): Observable<PayrollPeriodDto[]> {
    return this.http.get<PayrollPeriodDto[]>('/api/payroll/periods', { params: { entityId } });
  }

  createPayrollPeriod(input: Record<string, unknown>) {
    return this.http.post<PayrollPeriodDto>('/api/payroll/periods', input);
  }

  payslips(periodId: string): Observable<PayslipDto[]> {
    return this.http.get<PayslipDto[]>(`/api/payroll/periods/${periodId}/payslips`);
  }

  addPayslip(periodId: string, input: Record<string, unknown>) {
    return this.http.post<PayslipDto>(`/api/payroll/periods/${periodId}/payslips`, input);
  }

  validatePayrollPeriod(id: string) {
    return this.http.post(`/api/payroll/periods/${id}/validate`, {});
  }

  paySalaries(id: string, paymentAccountCode: string) {
    return this.http.post(`/api/payroll/periods/${id}/pay`, { paymentAccountCode });
  }

  paySocialCharges(id: string, paymentAccountCode: string) {
    return this.http.post(`/api/payroll/periods/${id}/pay-social`, { paymentAccountCode });
  }

  payrollPeriodReport(id: string) {
    return this.http.get<Record<string, unknown>>(`/api/payroll/periods/${id}/report`);
  }

  payrollAnalyticReport(entityId: string, fiscalYearId?: string) {
    return this.http.get<Record<string, unknown>>('/api/payroll/analytic-report', {
      params: fiscalYearId ? { entityId, fiscalYearId } : { entityId },
    });
  }

  // ===== Projets & bailleurs =====
  projects(entityId: string): Observable<ProjectDto[]> {
    return this.http.get<ProjectDto[]>('/api/grants/projects', { params: { entityId } });
  }

  createProject(input: Record<string, unknown>) {
    return this.http.post<ProjectDto>('/api/grants/projects', input);
  }

  donors(entityId: string): Observable<DonorDto[]> {
    return this.http.get<DonorDto[]>('/api/grants/donors', { params: { entityId } });
  }

  createDonor(input: Record<string, unknown>) {
    return this.http.post<DonorDto>('/api/grants/donors', input);
  }

  grants(entityId: string): Observable<FundingGrantDto[]> {
    return this.http.get<FundingGrantDto[]>('/api/grants', { params: { entityId } });
  }

  createGrant(input: Record<string, unknown>) {
    return this.http.post<FundingGrantDto>('/api/grants', input);
  }

  projectReport(projectId: string, entityId: string, fiscalYearId?: string) {
    return this.http.get<Record<string, unknown>>(`/api/grants/report/project/${projectId}`, {
      params: fiscalYearId ? { entityId, fiscalYearId } : { entityId },
    });
  }

  donorReport(donorId: string, entityId: string, fiscalYearId?: string) {
    return this.http.get<Record<string, unknown>>(`/api/grants/report/donor/${donorId}`, {
      params: fiscalYearId ? { entityId, fiscalYearId } : { entityId },
    });
  }

  // ===== Registre des donateurs (Art. 17) =====
  donorRegistry(entityId: string, fiscalYearId?: string): Observable<DonorRegistryEntryDto[]> {
    return this.http.get<DonorRegistryEntryDto[]>('/api/grants/donor-registry', {
      params: fiscalYearId ? { entityId, fiscalYearId } : { entityId },
    });
  }

  createDonorRegistryEntry(input: Record<string, unknown>) {
    return this.http.post<DonorRegistryEntryDto>('/api/grants/donor-registry', input);
  }

  donorRegistrySummary(entityId: string, fiscalYearId?: string) {
    return this.http.get<Record<string, unknown>>('/api/grants/donor-registry/summary', {
      params: fiscalYearId ? { entityId, fiscalYearId } : { entityId },
    });
  }

  donorRegistryExport(entityId: string, fiscalYearId?: string) {
    return this.http.get('/api/grants/donor-registry/export', {
      params: fiscalYearId ? { entityId, fiscalYearId } : { entityId },
      responseType: 'text',
    });
  }

  // ===== Membres & cotisations =====
  members(entityId: string): Observable<MemberDto[]> {
    return this.http.get<MemberDto[]>('/api/members', { params: { entityId } });
  }

  createMember(input: Record<string, unknown>) {
    return this.http.post<MemberDto>('/api/members', input);
  }

  contributions(entityId: string): Observable<MemberContributionDto[]> {
    return this.http.get<MemberContributionDto[]>('/api/members/contributions', { params: { entityId } });
  }

  createContribution(input: Record<string, unknown>) {
    return this.http.post<MemberContributionDto>('/api/members/contributions', input);
  }

  contributionsReport(entityId: string, fiscalYearId?: string) {
    return this.http.get<Record<string, unknown>>('/api/members/contributions/report', {
      params: fiscalYearId ? { entityId, fiscalYearId } : { entityId },
    });
  }

  // ===== Registre des entités =====
  registryEntries(entityId: string, type?: string): Observable<RegistryEntryDto[]> {
    return this.http.get<RegistryEntryDto[]>('/api/registry', {
      params: type ? { entityId, type } : { entityId },
    });
  }

  createRegistryEntry(input: Record<string, unknown>) {
    return this.http.post<RegistryEntryDto>('/api/registry', input);
  }

  deleteRegistryEntry(id: string) {
    return this.http.delete(`/api/registry/${id}`);
  }

  registryExport(entityId: string) {
    return this.http.get('/api/registry/export', {
      params: { entityId },
      responseType: 'text',
    });
  }

  downloadCsv(name: string, content: string) {
    const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  }
}
