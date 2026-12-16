import { Injectable, signal } from '@angular/core';
import { EntityDto } from './api.service';

const ENTITY_KEY = 'sycebnl.entity';
const FY_KEY = 'sycebnl.fiscalYear';

function isValidEntity(entity: unknown): entity is EntityDto {
  return (
    !!entity &&
    typeof entity === 'object' &&
    typeof (entity as EntityDto).id === 'string' &&
    (entity as EntityDto).id.length > 0 &&
    typeof (entity as EntityDto).name === 'string'
  );
}

function restoreEntity(): EntityDto | null {
  try {
    const raw = localStorage.getItem(ENTITY_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidEntity(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function restoreFiscalYear(entityId: string | undefined): { id: string; code: string } {
  if (!entityId) return { id: '', code: '' };
  try {
    const raw = localStorage.getItem(FY_KEY);
    if (!raw) return { id: '', code: '' };
    const parsed: unknown = JSON.parse(raw);
    const fy = parsed as { entityId?: string; fiscalYearId?: string; fiscalYearCode?: string } | null;
    if (fy && fy.entityId === entityId && typeof fy.fiscalYearId === 'string') {
      return { id: fy.fiscalYearId, code: typeof fy.fiscalYearCode === 'string' ? fy.fiscalYearCode : '' };
    }
    return { id: '', code: '' };
  } catch {
    return { id: '', code: '' };
  }
}

@Injectable({ providedIn: 'root' })
export class SessionStore {
  readonly entity = signal<EntityDto | null>(restoreEntity());
  readonly fiscalYearId = signal<string>('');
  readonly fiscalYearCode = signal<string>('');

  constructor() {
    const restored = restoreFiscalYear(restoreEntity()?.id);
    this.fiscalYearId.set(restored.id);
    this.fiscalYearCode.set(restored.code);
  }

  entityName(): string {
    return this.entity()?.name ?? '';
  }

  setEntity(entity: EntityDto | null): void {
    if (!isValidEntity(entity)) {
      // Sélection invalide (désélection du tableau, objet incomplet) :
      // on conserve l'entité courante au lieu d'effacer la session.
      return;
    }
    this.entity.set(entity);
    this.fiscalYearId.set('');
    this.fiscalYearCode.set('');
    try {
      localStorage.setItem(ENTITY_KEY, JSON.stringify(entity));
      localStorage.setItem(FY_KEY, '');
    } catch {
      /* stockage indisponible : la sélection reste en mémoire */
    }
  }

  setFiscalYear(id: string | null, code?: string): void {
    const entity = this.entity();
    if (!entity || !id || typeof id !== 'string' || id.length === 0) {
      return;
    }
    this.fiscalYearId.set(id);
    this.fiscalYearCode.set(typeof code === 'string' ? code : '');
    try {
      localStorage.setItem(FY_KEY, JSON.stringify({ entityId: entity.id, fiscalYearId: id, fiscalYearCode: this.fiscalYearCode() }));
    } catch {
      /* stockage indisponible : la sélection reste en mémoire */
    }
  }
}
