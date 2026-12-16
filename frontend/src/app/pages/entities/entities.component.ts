import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ApiService, EntityDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

@Component({
  selector: 'app-entities',
  standalone: true,
  imports: [FormsModule, ButtonModule, CardModule, InputTextModule, SelectModule, TableModule, TagModule, ToastModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Entités EBNL</h2>
    <div class="grid">
      <p-card header="Nouvelle entité">
        <div class="field"><input pInputText [(ngModel)]="name" placeholder="Nom de l'entité" /></div>
        <div class="field">
          <p-select [(ngModel)]="type" [options]="types" optionLabel="label" optionValue="value" placeholder="Type d'entité" />
        </div>
        <div class="field">
          <p-select [(ngModel)]="system" [options]="systems" optionLabel="label" optionValue="value" placeholder="Régime comptable" />
        </div>
        <p-button label="Créer (installe le plan comptable SYCEBNL)" (onClick)="create()" [loading]="busy()" />
      </p-card>
      <p-card header="Entités de l'organisation">
        <p-table [value]="entities()">
          <ng-template pTemplate="header">
            <tr><th>Nom</th><th>Type</th><th>Régime</th><th>Devise</th><th>Statut</th><th></th></tr>
          </ng-template>
          <ng-template pTemplate="body" let-e>
            <tr [class.active-row]="store.entity()?.id === e.id">
              <td>{{ e.name }}</td>
              <td>{{ typeLabel(e.type) }}</td>
              <td>{{ e.system === 'SMT' ? 'SMT' : 'Système normal' }}</td>
              <td>{{ e.currency }}</td>
              <td>
                @if (store.entity()?.id === e.id) {
                  <p-tag value="Active" severity="success" icon="pi pi-check-circle" [rounded]="true" />
                }
              </td>
              <td>
                @if (store.entity()?.id !== e.id) {
                  <p-button label="Activer" icon="pi pi-power-off" size="small" [outlined]="true" (onClick)="select(e)" />
                }
              </td>
            </tr>
          </ng-template>
        </p-table>
        @if (selected()) {
          <p class="hint">Entité active : <b>{{ selected()?.name }}</b> — visible dans tous les modules.</p>
        }
      </p-card>
    </div>
  `,
  styles: [
    `.grid { display: grid; grid-template-columns: 1fr 2fr; gap: 1rem; align-items: start; }
     .field { margin-bottom: 0.75rem; }
     .field input, .field p-select { width: 100%; }
     .hint { color: var(--text-color-secondary); }
     :host ::ng-deep tr.active-row td { background: rgba(59, 130, 246, 0.08); }`,
  ],
})
export class EntitiesComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly store = inject(SessionStore);
  private readonly toast = inject(MessageService);

  readonly entities = signal<EntityDto[]>([]);
  readonly selected = signal<EntityDto | null>(null);
  readonly busy = signal(false);

  name = '';
  type = 'ASSOCIATION';
  system = 'NORMAL';

  readonly types = [
    { label: 'Association', value: 'ASSOCIATION' },
    { label: 'Ordre professionnel', value: 'ORDRE_PROFESSIONNEL' },
    { label: 'ONG à projet', value: 'ONG_PROJET' },
    { label: 'Fondation', value: 'FONDATION' },
  ];
  readonly systems = [
    { label: 'Système normal', value: 'NORMAL' },
    { label: 'Système minimal de trésorerie (SMT)', value: 'SMT' },
  ];

  ngOnInit() {
    this.load();
  }

  load() {
    this.api.entities().subscribe((list) => {
      this.entities.set(list);
      const current = this.store.entity();
      if (current) {
        const found = list.find((e) => e.id === current.id) ?? null;
        if (found) {
          this.selected.set(found);
          this.store.setEntity(found);
        } else {
          this.selected.set(current);
        }
      }
    });
  }

  create() {
    if (!this.name) return;
    this.busy.set(true);
    this.api.createEntity({ name: this.name, type: this.type, system: this.system }).subscribe({
      next: (entity) => {
        this.busy.set(false);
        this.name = '';
        this.toast.add({ severity: 'success', summary: 'Entité créée', detail: 'Plan comptable SYCEBNL installé (949 comptes)' });
        this.load();
        this.select(entity);
      },
      error: (e) => {
        this.busy.set(false);
        this.toast.add({ severity: 'error', summary: 'Erreur', detail: e?.error?.message });
      },
    });
  }

  select(entity: EntityDto | null) {
    this.store.setEntity(entity);
    this.selected.set(this.store.entity());
  }

  typeLabel(type: string): string {
    return this.types.find((t) => t.value === type)?.label ?? type;
  }
}
