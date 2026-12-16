import { Injectable, signal } from '@angular/core';
import { EntityDto } from './api.service';

@Injectable({ providedIn: 'root' })
export class SessionStore {
  readonly entity = signal<EntityDto | null>(null);
  readonly fiscalYearId = signal<string>('');

  entityName(): string {
    return this.entity()?.name ?? '';
  }
}
