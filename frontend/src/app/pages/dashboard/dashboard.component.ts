import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ApiService, DashboardKpisDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule, TableModule, ToastModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Tableau de bord</h2>
    @if (!store.entity() || !store.fiscalYearId()) {
      <p-card><p>Sélectionnez d'abord une entité et un exercice.</p></p-card>
    } @else {
      <div class="toolbar no-print">
        <span class="subtitle">{{ data()?.entity?.name }} — {{ data()?.fiscalYear?.code }}</span>
        <p-button label="PDF bilan" icon="pi pi-file-pdf" severity="danger" [text]="true" [loading]="busy()" (onClick)="exportPdf('bilan')" />
        <p-button label="PDF compte de résultat" icon="pi pi-file-pdf" severity="danger" [text]="true" [loading]="busy()" (onClick)="exportPdf('compte-de-resultat')" />
        <p-button label="PDF annexes" icon="pi pi-file-pdf" severity="danger" [text]="true" [loading]="busy()" (onClick)="exportPdf('annexes')" />
        <p-button label="Excel (multi-feuilles)" icon="pi pi-file-excel" severity="success" [text]="true" [loading]="busy()" (onClick)="exportExcel()" />
      </div>

      @if (data(); as d) {
        <div class="cards">
          <div class="kpi" [class.pos]="d.kpis.resultatNet >= 0" [class.neg]="d.kpis.resultatNet < 0">
            <span class="label">Résultat net</span>
            <span class="value">{{ d.kpis.resultatNet | number:'1.0-0' }}</span>
            <span class="unit">{{ d.entity.currency }}</span>
          </div>
          <div class="kpi">
            <span class="label">Produits</span>
            <span class="value">{{ d.kpis.produits | number:'1.0-0' }}</span>
            <span class="unit">{{ d.entity.currency }}</span>
          </div>
          <div class="kpi">
            <span class="label">Charges</span>
            <span class="value">{{ d.kpis.charges | number:'1.0-0' }}</span>
            <span class="unit">{{ d.entity.currency }}</span>
          </div>
          <div class="kpi">
            <span class="label">Trésorerie</span>
            <span class="value">{{ d.kpis.tresorerie | number:'1.0-0' }}</span>
            <span class="unit">{{ d.entity.currency }}</span>
          </div>
          <div class="kpi">
            <span class="label">Fonds dédiés</span>
            <span class="value">{{ d.kpis.fondsDedies | number:'1.0-0' }}</span>
            <span class="unit">{{ d.entity.currency }}</span>
          </div>
          <div class="kpi">
            <span class="label">Immobilisations (net)</span>
            <span class="value">{{ d.kpis.immobilisationsNet | number:'1.0-0' }}</span>
            <span class="unit">{{ d.entity.currency }}</span>
          </div>
          <div class="kpi">
            <span class="label">Créances</span>
            <span class="value">{{ d.kpis.creances | number:'1.0-0' }}</span>
            <span class="unit">{{ d.entity.currency }}</span>
          </div>
          <div class="kpi">
            <span class="label">Dettes fournisseurs</span>
            <span class="value">{{ d.kpis.dettesFournisseurs | number:'1.0-0' }}</span>
            <span class="unit">{{ d.entity.currency }}</span>
          </div>
        </div>

        <div class="grid2">
          <p-card header="Ressources humaines">
            <table class="kv">
              <tr><th>Effectif payé sur l'exercice</th><td>{{ d.payroll.effectif }}</td></tr>
              <tr><th>Masse salariale (brut)</th><td>{{ d.payroll.masseSalariale | number:'1.0-0' }}</td></tr>
              <tr><th>Coût employeur total</th><td>{{ d.payroll.coutEmployeur | number:'1.0-0' }}</td></tr>
            </table>
          </p-card>
          <p-card header="Dons reçus (registre Art. 17)">
            <table class="kv">
              <tr><th>Nombre de dons</th><td>{{ d.dons.count }}</td></tr>
              <tr><th>Total valorisé</th><td>{{ d.dons.total | number:'1.0-0' }}</td></tr>
            </table>
          </p-card>
          <p-card header="Budget">
            <table class="kv">
              <tr><th>Lignes budgétaires</th><td>{{ d.budget.lignes }}</td></tr>
              <tr><th>Budget total</th><td>{{ d.budget.totalBudget | number:'1.0-0' }}</td></tr>
              <tr><th>Réalisé</th><td>{{ d.budget.totalSpent | number:'1.0-0' }}</td></tr>
              <tr><th>Taux d'exécution</th><td>@if (d.budget.tauxExecution !== null) { {{ d.budget.tauxExecution }} % } @else { — }</td></tr>
            </table>
          </p-card>
          <p-card header="Charges par nature">
            @for (c of d.chargesParClasse; track c.classe) {
              <div class="bar-row">
                <span class="bar-label">Classe {{ c.classe }}</span>
                <div class="bar"><div class="bar-fill" [style.width.%]="barPct(c.montant, d.chargesParClasse)"></div></div>
                <span class="bar-value">{{ c.montant | number:'1.0-0' }}</span>
              </div>
            } @empty {
              <p>Aucune charge enregistrée.</p>
            }
          </p-card>
        </div>

        <p-card header="Derniers mouvements validés">
          <p-table [value]="d.derniersMouvements" [size]="'small'">
            <ng-template pTemplate="header"><tr><th>Date</th><th>Journal</th><th>Pièce</th><th>Libellé</th></tr></ng-template>
            <ng-template pTemplate="body" let-m><tr><td>{{ m.date }}</td><td>{{ m.journal }}</td><td>{{ m.piece }}</td><td>{{ m.description }}</td></tr></ng-template>
          </p-table>
        </p-card>
      }
    }
  `,
  styles: [
    `.toolbar { display: flex; gap: 0.5rem; align-items: center; margin-bottom: 1rem; }
     .subtitle { font-weight: 600; margin-right: 0.5rem; }
     .cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.75rem; margin-bottom: 1rem; }
     .kpi { display: flex; flex-direction: column; padding: 0.85rem 1rem; border: 1px solid var(--surface-border); border-radius: 8px; background: var(--surface-card); }
     .kpi .label { font-size: 0.75rem; color: var(--text-color-secondary); }
     .kpi .value { font-size: 1.15rem; font-weight: 700; }
     .kpi .unit { font-size: 0.7rem; color: var(--text-color-secondary); }
     .kpi.pos .value { color: var(--green-600); } .kpi.neg .value { color: var(--red-600); }
     .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; }
     .kv { width: 100%; } .kv th { text-align: left; padding: 0.3rem; color: var(--text-color-secondary); } .kv td { padding: 0.3rem; font-weight: 600; }
     .bar-row { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.4rem; }
     .bar-label { width: 90px; font-size: 0.8rem; }
     .bar { flex: 1; height: 10px; background: var(--surface-hover); border-radius: 5px; overflow: hidden; }
     .bar-fill { height: 100%; background: var(--primary-color); }
     .bar-value { width: 110px; text-align: right; font-size: 0.8rem; }
     @media print { .no-print { display: none; } aside { display: none !important; } }`,
  ],
})
export class DashboardComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly toast = inject(MessageService);
  readonly store = inject(SessionStore);

  readonly data = signal<DashboardKpisDto | null>(null);
  readonly busy = signal(false);

  ngOnInit() { this.load(); }

  load() {
    const entityId = this.store.entity()?.id;
    const fiscalYearId = this.store.fiscalYearId();
    if (!entityId || !fiscalYearId) return;
    this.api.dashboardKpis(entityId, fiscalYearId).subscribe((d) => this.data.set(d));
  }

  barPct(value: number, rows: Array<{ montant: number }>) {
    const max = Math.max(...rows.map((r) => r.montant), 1);
    return Math.round((value / max) * 100);
  }

  exportPdf(name: string) {
    this.busy.set(true);
    this.api.downloadReport('pdf', this.store.entity()!.id, this.store.fiscalYearId(), name).then((buf) => {
      this.api.saveFile(buf, `${name}-${this.store.fiscalYearId().slice(-6)}.pdf`, 'application/pdf');
      this.busy.set(false);
      this.toast.add({ severity: 'success', summary: 'PDF téléchargé' });
    }).catch(() => {
      this.busy.set(false);
      this.toast.add({ severity: 'error', summary: 'Erreur', detail: 'Génération PDF impossible' });
    });
  }

  exportExcel() {
    this.busy.set(true);
    this.api.downloadReport('excel', this.store.entity()!.id, this.store.fiscalYearId()).then((buf) => {
      this.api.saveFile(buf, `etats-financiers-${this.data()?.fiscalYear.code ?? ''}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      this.busy.set(false);
      this.toast.add({ severity: 'success', summary: 'Excel téléchargé (multi-feuilles)' });
    }).catch(() => {
      this.busy.set(false);
      this.toast.add({ severity: 'error', summary: 'Erreur', detail: 'Génération Excel impossible' });
    });
  }
}
