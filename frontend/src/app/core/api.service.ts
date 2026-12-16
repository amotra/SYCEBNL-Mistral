import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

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
}
