import { Component, OnInit, inject, signal } from '@angular/core';
import { DecimalPipe, DatePipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ApiService, ChecklistDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

@Component({
  selector: 'app-closing',
  standalone: true,
  imports: [ButtonModule, CardModule, TableModule, TagModule, ToastModule, DecimalPipe, DatePipe],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Clôture de l'exercice</h2>
    @if (!store.entity() || !store.fiscalYearId()) {
      <p-card><p>Sélectionnez une entité et un exercice.</p></p-card>
    } @else {
      <div class="grid">
        <p-card [header]="'Checklist — ' + (checklist()?.fiscalYearCode ?? '')">
          <ul class="checks">
            <li><i class="pi" [class.pi-check-circle]="checklist()?.ready" [class.pi-times-circle]="!checklist()?.ready"></i> Aucun brouillon restant</li>
            <li><i class="pi pi-info-circle"></i> Périodes encore ouvertes : {{ checklist()?.openPeriods }}</li>
          </ul>
          <div class="result">
            <span>Résultat net de l'exercice :</span>
            <b>{{ checklist()?.resultatNet | number }}</b>
          </div>
          <p-button
            label="Lancer la clôture"
            severity="warn"
            icon="pi pi-lock"
            [loading]="busy()"
            [disabled]="!checklist()?.ready"
            (onClick)="close()"
          />
          <p class="hint">
            La clôture soldé les comptes de gestion (classes 6, 7, 8), affecte le résultat
            (131/139 → 128 pour une association, → 165 pour une ONG à projet), génère les
            à-nouveaux si l'exercice suivant existe, ferme les périodes et verrouille l'exercice.
          </p>
        </p-card>
        <p-card header="Contrôles">
          <p-table [value]="checklist()?.checks ?? []">
            <ng-template pTemplate="header"><tr><th>Contrôle</th><th>État</th></tr></ng-template>
            <ng-template pTemplate="body" let-c>
              <tr><td>{{ c.label }}</td><td><p-tag [severity]="c.ok ? 'success' : 'warn'" [value]="c.ok ? 'OK' : 'À traiter'" /></td></tr>
            </ng-template>
          </p-table>
          @if (closingState(); as state) {
            <h4>Clôture effectuée</h4>
            <ul>
              <li>Résultat net : {{ $any(state['resultatNet']) | number }}</li>
              <li>Affectation : {{ state['allocationTarget'] }}</li>
              <li>À-nouveaux : {{ state['openingEntryId'] ? 'générés' : 'différés (aucun exercice suivant)' }}</li>
            </ul>
          }
        </p-card>
      </div>
    }
  `,
  styles: [
    `.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; align-items: start; }
     .checks { list-style: none; padding: 0; margin: 0 0 1rem; }
     .checks li { margin-bottom: 0.4rem; }
     .result { display: flex; gap: 0.5rem; margin-bottom: 1rem; font-size: 1.05rem; }
     .hint { color: var(--text-color-secondary); font-size: 0.85rem; }`,
  ],
})
export class ClosingComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly store = inject(SessionStore);
  private readonly toast = inject(MessageService);

  readonly checklist = signal<ChecklistDto | null>(null);
  readonly closingState = signal<Record<string, unknown> | null>(null);
  readonly busy = signal(false);

  ngOnInit() {
    this.load();
  }

  load() {
    const fy = this.store.fiscalYearId();
    if (!fy) return;
    this.api.checklist(fy).subscribe((c) => this.checklist.set(c));
  }

  close() {
    const fy = this.store.fiscalYearId();
    if (!fy) return;
    this.busy.set(true);
    this.api.runClosing(fy).subscribe({
      next: (res) => {
        this.busy.set(false);
        this.closingState.set(res.closingState);
        this.toast.add({ severity: 'success', summary: 'Exercice clôturé', detail: 'États financiers disponibles' });
        this.load();
      },
      error: (e) => {
        this.busy.set(false);
        this.toast.add({ severity: 'error', summary: 'Clôture impossible', detail: e?.error?.message });
      },
    });
  }
}
