import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { InputNumberModule } from 'primeng/inputnumber';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ApiService, RegistryEntryDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

const ENTRY_TYPES = [
  { label: 'Membre', value: 'MEMBRE' },
  { label: 'Résolution', value: 'RESOLUTION' },
  { label: 'Don', value: 'DON' },
  { label: 'Cotisation', value: 'COTISATION' },
  { label: 'Sanction', value: 'SANCTION' },
  { label: 'Inscription', value: 'INSCRIPTION' },
  { label: 'Convention', value: 'CONVENTION' },
  { label: 'Autre', value: 'AUTRE' },
];

@Component({
  selector: 'app-registre',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, CardModule, InputTextModule, InputNumberModule, TableModule, ToastModule, DatePickerModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Registre des entités</h2>
    @if (!store.entity()) {
      <p-card><p>Sélectionnez d'abord une entité.</p></p-card>
    } @else {
      <p-card header="Nouvelle inscription au registre">
        <div class="row">
          <select [(ngModel)]="rType" class="sel">
            @for (t of types; track t.value) { <option [value]="t.value">{{ t.label }}</option> }
          </select>
          <input pInputText [(ngModel)]="rReference" placeholder="Référence (ex. RG-2025-001)" />
          <p-datepicker [(ngModel)]="rDate" dateFormat="dd/mm/yy" [showIcon]="true" placeholder="Date" />
          <input pInputText [(ngModel)]="rTitle" placeholder="Objet" />
        </div>
        <div class="row">
          <input pInputText [(ngModel)]="rPerson" placeholder="Personne concernée (optionnel)" />
          <p-inputNumber [(ngModel)]="rAmount" placeholder="Montant (optionnel)" mode="decimal" />
          <input pInputText [(ngModel)]="rDocument" placeholder="Réf. document / pièce (optionnel)" />
        </div>
        <p-button label="Inscrire" (onClick)="create()" [loading]="busy()" />
      </p-card>

      <p-card header="Registre">
        <div class="actions">
          <select [(ngModel)]="filterType" class="sel" (change)="load()">
            <option value="">— Tous les types —</option>
            @for (t of types; track t.value) { <option [value]="t.value">{{ t.label }}</option> }
          </select>
          <p-button label="Exporter (CSV)" icon="pi pi-download" [text]="true" (onClick)="export()" />
        </div>
        <p-table [value]="entries()" dataKey="id">
          <ng-template pTemplate="header">
            <tr><th>Réf.</th><th>Type</th><th>Date</th><th>Objet</th><th>Personne</th><th>Montant</th><th>Document</th><th></th></tr>
          </ng-template>
          <ng-template pTemplate="body" let-e>
            <tr>
              <td>{{ e.reference }}</td><td>{{ typeLabel(e.type) }}</td><td>{{ e.entryDate?.slice(0, 10) }}</td>
              <td>{{ e.title }}</td><td>{{ e.person }}</td><td>{{ e.amount | number:'1.0-0' }}</td><td>{{ e.documentRef }}</td>
              <td><p-button icon="pi pi-trash" severity="danger" [text]="true" (onClick)="remove(e)" /></td>
            </tr>
          </ng-template>
        </p-table>
      </p-card>
    }
  `,
  styles: [
    `.row { display: flex; gap: 0.75rem; margin-bottom: 0.75rem; flex-wrap: wrap; align-items: center; }
     .sel { padding: 0.5rem; } .actions { display: flex; gap: 0.75rem; align-items: center; margin-bottom: 0.5rem; }`,
  ],
})
export class RegistreComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly toast = inject(MessageService);
  readonly store = inject(SessionStore);

  readonly types = ENTRY_TYPES;
  readonly entries = signal<RegistryEntryDto[]>([]);
  readonly busy = signal(false);

  rType = 'MEMBRE'; rReference = ''; rDate: Date | null = null; rTitle = '';
  rPerson = ''; rAmount = 0; rDocument = '';
  filterType = '';

  ngOnInit() { this.load(); }

  private entityId() { return this.store.entity()!.id; }

  load() {
    if (!this.store.entity()) return;
    this.api.registryEntries(this.entityId(), this.filterType || undefined).subscribe((e) => this.entries.set(e));
  }

  typeLabel(type: string) { return this.types.find((t) => t.value === type)?.label ?? type; }

  create() {
    this.busy.set(true);
    this.api.createRegistryEntry({
      entityId: this.entityId(), type: this.rType, reference: this.rReference,
      entryDate: this.toIso(this.rDate), title: this.rTitle,
      person: this.rPerson || undefined, amount: this.rAmount || undefined,
      documentRef: this.rDocument || undefined,
    }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Inscription enregistrée' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  remove(e: RegistryEntryDto) {
    this.busy.set(true);
    this.api.deleteRegistryEntry(e.id).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Ligne supprimée' }); this.busy.set(false); this.load(); },
      error: (err: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(err) }); this.busy.set(false); },
    });
  }

  export() {
    this.api.registryExport(this.entityId()).subscribe((csv) => {
      this.api.downloadCsv('registre-entite.csv', csv);
      this.toast.add({ severity: 'success', summary: 'Export téléchargé' });
    });
  }

  private err(e: unknown): string {
    const anyE = e as { error?: { message?: string | string[] } };
    const m = anyE?.error?.message;
    return Array.isArray(m) ? m.join(', ') : m ?? 'Erreur inconnue';
  }
  private toIso(date: Date | null): string {
    if (!date) return '';
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

}
