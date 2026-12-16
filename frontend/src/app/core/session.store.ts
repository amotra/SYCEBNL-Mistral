import { Injectable, signal } from '@angular/core';
import { EntityDto } from './api.service';

const STORAGE_KEY = 'sycebnl.entity';

function isValidEntity(entity: unknown): entity is EntityDto {
  return (
    !!entity &&
    typeof entity === 'object' &&
    typeof (entity as EntityDto).id === 'string' &&
    (entity as EntityDto).id.length > 0 &&
    typeof (entity as EntityDto).name === 'string'
  );
}

function restore(): EntityDto | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidEntity(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

@Injectable({ providedIn: 'root' })
export class SessionStore {
  readonly entity = signal<EntityDto | null>(restore());
  readonly fiscalYearId = signal<string>('');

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
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entity));
    } catch {
      /* stockage indisponible : la sélection reste en mémoire */
    }
  }
}
