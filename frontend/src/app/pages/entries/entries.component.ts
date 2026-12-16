import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DecimalPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import {
  ApiService,
  EntryDto,
  EntryLineDto,
} from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

interface DraftLine extends EntryLineDto {
  accountLabel: string;
}

@Component({
  selector: 'app-entries',
  standalone: true,
  imports: [DecimalPipe, DatePipe, FormsModule, ButtonModule, CardModule, DatePickerModule, InputTextModule, SelectModule, TableModule, ToastModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Saisie comptable</h2>
    @if (!store.entity() || !selectedYear()) {
      <p-card><p>Sélectionnez une entité puis un exercice.</p></p-card>
    } @else {
      <div class="grid">
        <p-card header="Nouvelle écriture">
          <div class="row">
            <p-select [(ngModel)]="journalCode" [options]="journals()" optionLabel="label" optionValue="code" placeholder="Journal" styleClass="w-full" />
            <p-datepicker [(ngModel)]="date" dateFormat="dd/mm/yy" [showIcon]="true" placeholder="Date" />
          </div>
          <div class="field"><input pInputText [(ngModel)]="description" placeholder="Libellé de l'écriture" /></div>
          <div class="field"><input pInputText [(ngModel)]="pieceNumber" placeholder="N° pièce (optionnel)" /></div>

          <p-table [value]="lines()" dataKey="idx">
            <ng-template pTemplate="header">
              <tr><th style="width:12rem">Compte</th><th>Libellé ligne</th><th style="width:9rem">Débit</th><th style="width:9rem">Crédit</th><th></th></tr>
            </ng-template>
            <ng-template pTemplate="body" let-line let-i="rowIndex">
              <tr>
                <td>
                  <input pInputText [(ngModel)]="line.accountCode" (ngModelChange)="lookup(line)" placeholder="ex. 571" />
                  <small class="acct">{{ line.accountLabel }}</small>
                </td>
                <td><input pInputText [(ngModel)]="line.label" /></td>
                <td><input pInputText type="number" [(ngModel)]="line.debit" /></td>
                <td><input pInputText type="number" [(ngModel)]="line.credit" /></td>
                <td><p-button icon="pi pi-times" [text]="true" severity="danger" (onClick)="removeLine(i)" /></td>
              </tr>
            </ng-template>
          </p-table>
          <div class="totals">
            <span>Débit : {{ totalDebit() | number: '1.2-2' }}</span>
            <span>Crédit : {{ totalCredit() | number: '1.2-2' }}</span>
            <span [class.ok]="balanced()" [class.ko]="!balanced()">{{ balanced() ? 'Équilibrée' : 'Déséquilibrée' }}</span>
          </div>
          <div class="actions">
            <p-button label="Ajouter une ligne" [text]="true" icon="pi pi-plus" (onClick)="addLine()" />
            <p-button label="Enregistrer (brouillon)" severity="secondary" [outlined]="true" (onClick)="save(false)" [loading]="busy()" />
            <p-button label="Valider et comptabiliser" (onClick)="save(true)" [loading]="busy()" />
          </div>
        </p-card>

        <p-card header="Journal de l'exercice">
          <p-table [value]="entries()" dataKey="id" [scrollable]="true" scrollHeight="30rem" [size]="'small'">
            <ng-template pTemplate="header">
              <tr><th>Date</th><th>Jnl</th><th>Libellé</th><th>Pièce</th><th>Statut</th><th></th></tr>
            </ng-template>
            <ng-template pTemplate="body" let-e>
              <tr>
                <td>{{ e.entryDate | date: 'shortDate' }}</td>
                <td>{{ e.journal.code }}</td>
                <td>{{ e.description }}</td>
                <td>{{ e.pieceNumber }}</td>
                <td>{{ e.status === 'VALIDATED' ? 'Validée' : 'Brouillon' }}</td>
                <td>
                  @if (e.status === 'DRAFT') {
                    <p-button icon="pi pi-check" [text]="true" (onClick)="validate(e)" />
                    <p-button icon="pi pi-trash" [text]="true" severity="danger" (onClick)="remove(e)" />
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
    `.grid { display: grid; grid-template-columns: 3fr 2fr; gap: 1rem; align-items: start; }
     .row { display: flex; gap: 0.5rem; margin-bottom: 0.75rem; }
     .field { margin-bottom: 0.75rem; }
     .field input { width: 100%; }
     .totals { display: flex; gap: 1.5rem; margin: 0.75rem 0; font-weight: 600; }
     .ok { color: var(--green-500); }
     .ko { color: var(--red-500); }
     .actions { display: flex; gap: 0.5rem; }
     .acct { display: block; color: var(--text-color-secondary); min-height: 1rem; }`,
  ],
})
export class EntriesComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly store = inject(SessionStore);
  private readonly toast = inject(MessageService);

  readonly lines = signal<DraftLine[]>([]);
  readonly entries = signal<EntryDto[]>([]);
  readonly busy = signal(false);
  readonly totalDebit = computed(() => this.lines().reduce((s, l) => s + Number(l.debit || 0), 0));
  readonly totalCredit = computed(() => this.lines().reduce((s, l) => s + Number(l.credit || 0), 0));
  readonly balanced = computed(() => this.totalDebit() > 0 && this.totalDebit() === this.totalCredit());

  journalCode = 'OD';
  date = new Date();
  description = '';
  pieceNumber = '';
  private allJournals: Array<{ code: string; label: string }> = [];

  selectedYear() {
    return this.store.fiscalYearId();
  }

  journals() {
    return this.allJournals;
  }

  ngOnInit() {
    const entity = this.store.entity();
    if (!entity) return;
    this.api.journals(entity.id).subscribe((list) => (this.allJournals = list));
    this.addLine();
    this.addLine();
    this.loadEntries();
  }

  loadEntries() {
    const entity = this.store.entity();
    const fy = this.store.fiscalYearId();
    if (!entity || !fy) return;
    this.api.entries({ entityId: entity.id, fiscalYearId: fy }).subscribe((list) => this.entries.set(list));
  }

  addLine() {
    this.lines.update((lines) => [...lines, { accountCode: '', label: '', debit: 0, credit: 0, accountLabel: '' }]);
  }

  removeLine(index: number) {
    this.lines.update((lines) => lines.filter((_, i) => i !== index));
  }

  lookup(line: DraftLine) {
    const entity = this.store.entity();
    if (!entity || !line.accountCode || line.accountCode.length < 2) return;
    this.api.accounts(entity.id, line.accountCode).subscribe((matches) => {
      const exact = matches.find((m) => m.code === line.accountCode) ?? matches[0];
      line.accountLabel = exact ? exact.label : '';
    });
  }

  save(validate: boolean) {
    const entity = this.store.entity();
    const fy = this.store.fiscalYearId();
    if (!entity || !fy || !this.balanced()) {
      this.toast.add({ severity: 'warn', summary: 'Écriture déséquilibrée ou contexte manquant' });
      return;
    }
    this.busy.set(true);
    this.api
      .createEntry(
        {
          entityId: entity.id,
          journalCode: this.journalCode,
          entryDate: this.toIso(this.date),
          description: this.description,
          pieceNumber: this.pieceNumber || undefined,
          lines: this.lines().map(({ accountCode, label, debit, credit }) => ({
            accountCode,
            label,
            debit: Number(debit) || 0,
            credit: Number(credit) || 0,
          })),
        },
        validate,
      )
      .subscribe({
        next: () => {
          this.busy.set(false);
          this.lines.set([]);
          this.addLine();
          this.addLine();
          this.description = '';
          this.pieceNumber = '';
          this.toast.add({ severity: 'success', summary: validate ? 'Écriture comptabilisée' : 'Brouillon enregistré' });
          this.loadEntries();
        },
        error: (e) => {
          this.busy.set(false);
          this.toast.add({ severity: 'error', summary: 'Erreur', detail: e?.error?.message });
        },
      });
  }

  validate(entry: EntryDto) {
    this.api.validateEntry(entry.id).subscribe({
      next: () => this.loadEntries(),
      error: (e) => this.toast.add({ severity: 'error', summary: 'Erreur', detail: e?.error?.message }),
    });
  }

  remove(entry: EntryDto) {
    this.api.deleteEntry(entry.id).subscribe({
      next: () => this.loadEntries(),
      error: (e) => this.toast.add({ severity: 'error', summary: 'Erreur', detail: e?.error?.message }),
    });
  }

  private toIso(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}
