import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ApiService, FiscalYearDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

@Component({
  selector: 'app-fiscal-years',
  standalone: true,
  imports: [DatePipe, FormsModule, ButtonModule, CardModule, InputTextModule, TableModule, TagModule, ToastModule, DatePickerModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Exercices comptables</h2>
    @if (!store.entity()) {
      <p-card><p>Sélectionnez d'abord une entité dans « Entités EBNL ».</p></p-card>
    } @else {
      <div class="grid">
        <p-card [header]="'Nouvel exercice — ' + (store.entity()?.name ?? '')">
          <div class="field"><input pInputText [(ngModel)]="code" placeholder="Code (ex. EX2026)" /></div>
          <div class="field"><p-datepicker [(ngModel)]="startDate" dateFormat="dd/mm/yy" [showIcon]="true" placeholder="Début" /></div>
          <div class="field"><p-datepicker [(ngModel)]="endDate" dateFormat="dd/mm/yy" [showIcon]="true" placeholder="Fin" /></div>
          <p-button label="Créer l'exercice" (onClick)="create()" [loading]="busy()" />
          <p class="hint">12 périodes mensuelles sont créées automatiquement. L'exercice précédent doit être clôturé.</p>
        </p-card>
        <p-card header="Exercices">
          <p-table [value]="years()">
            <ng-template pTemplate="header">
              <tr><th>Code</th><th>Du</th><th>Au</th><th>Statut</th><th>Périodes</th><th></th></tr>
            </ng-template>
            <ng-template pTemplate="body" let-y>
              <tr [class.active-row]="store.fiscalYearId() === y.id">
                <td>{{ y.code }}</td>
                <td>{{ y.startDate | date: 'shortDate' }}</td>
                <td>{{ y.endDate | date: 'shortDate' }}</td>
                <td>{{ statusLabel(y.status) }}</td>
                <td>{{ openPeriods(y) }} / {{ y.periods.length }} ouvertes</td>
                <td>
                  @if (store.fiscalYearId() === y.id) {
                    <p-tag value="Actif" severity="success" icon="pi pi-check-circle" [rounded]="true" />
                  } @else {
                    <p-button label="Activer" icon="pi pi-power-off" size="small" [outlined]="true" (onClick)="select(y)" />
                  }
                </td>
              </tr>
            </ng-template>
          </p-table>
        </p-card>
      </div>
    }
  `,
  styles: [
    `.grid { display: grid; grid-template-columns: 1fr 2fr; gap: 1rem; align-items: start; }
     .field { margin-bottom: 0.75rem; }
     .hint { color: var(--text-color-secondary); font-size: 0.85rem; }
     :host ::ng-deep tr.active-row td { background: rgba(59, 130, 246, 0.08); }`,
  ],
})
export class FiscalYearsComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly store = inject(SessionStore);
  private readonly toast = inject(MessageService);

  readonly years = signal<FiscalYearDto[]>([]);
  readonly busy = signal(false);
  code = '';
  startDate: Date | null = null;
  endDate: Date | null = null;

  ngOnInit() {
    this.load();
  }

  load() {
    const entity = this.store.entity();
    if (!entity) return;
    this.api.fiscalYears(entity.id).subscribe((list) => this.years.set(list));
  }

  create() {
    const entity = this.store.entity();
    if (!entity?.id || !this.code || !this.startDate || !this.endDate) {
      this.toast.add({
        severity: 'warn',
        summary: 'Formulaire incomplet',
        detail: !entity?.id ? 'Sélectionnez d’abord une entité dans « Entités EBNL ».' : 'Renseignez le code et les deux dates.',
      });
      return;
    }
    this.busy.set(true);
    this.api.createFiscalYear({ entityId: entity.id, code: this.code, startDate: this.toIso(this.startDate), endDate: this.toIso(this.endDate) }).subscribe({
      next: () => {
        this.busy.set(false);
        this.code = '';
        this.toast.add({ severity: 'success', summary: 'Exercice créé' });
        this.load();
      },
      error: (e) => {
        this.busy.set(false);
        this.toast.add({ severity: 'error', summary: 'Erreur', detail: e?.error?.message });
      },
    });
  }

  select(year: FiscalYearDto) {
    this.store.setFiscalYear(year.id, year.code);
    this.toast.add({ severity: 'success', summary: 'Exercice activé', detail: year.code + ' — utilisé par tous les modules' });
  }

  openPeriods(year: FiscalYearDto): number {
    return year.periods.filter((p) => p.status === 'OPEN').length;
  }

  statusLabel(status: string): string {
    return { OPEN: 'Ouvert', CLOSING: 'En clôture', CLOSED: 'Clôturé' }[status] ?? status;
  }
  private toIso(date: Date | null): string {
    if (!date) return '';
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

}
