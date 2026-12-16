import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { SelectButtonModule } from 'primeng/selectbutton';
import { TableModule } from 'primeng/table';
import { ApiService, EntryLineDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

interface BilanDto {
  actif: Record<string, number>;
  passif: Record<string, number>;
  resultatNet: number;
  detail: Record<string, EntryLineDto[]>;
  fiscalYear: { code: string };
}

interface CompteResultatDto {
  revenus: EntryLineDto[];
  charges: EntryLineDto[];
  totalRevenus: number;
  totalCharges: number;
  resultatActivitesOrdinaires: number;
  produitsHao: EntryLineDto[];
  chargesHao: EntryLineDto[];
  resultatHao: number;
  resultatNet: number;
}

interface TerDto {
  ressources: EntryLineDto[];
  chargesFonctionnement: EntryLineDto[];
  totals: Record<string, number>;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [FormsModule, ButtonModule, CardModule, SelectButtonModule, TableModule, CurrencyPipe, DatePipe, DecimalPipe],
  template: `
    <h2>États financiers</h2>
    @if (!store.entity() || !store.fiscalYearId()) {
      <p-card><p>Sélectionnez une entité et un exercice.</p></p-card>
    } @else {
      <div class="export-bar" style="display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap;">
        <p-button label="PDF — {{ tab === 'bilan' ? 'Bilan' : tab === 'cr' ? 'Compte de résultat' : 'Tableau emplois-ressources' }}" icon="pi pi-file-pdf" severity="danger" [outlined]="true" (onClick)="exportPdf(tab === 'bilan' ? 'bilan' : tab === 'cr' ? 'compte-de-resultat' : 'tableau-emplois-ressources')" />
        @if (store.entity()?.system === 'SMT') {
          <p-button label="PDF — Annexes SMT" icon="pi pi-file-pdf" severity="danger" [outlined]="true" (onClick)="exportPdf('annexes-smt')" />
        } @else {
          <p-button label="PDF — Annexes" icon="pi pi-file-pdf" severity="danger" [outlined]="true" (onClick)="exportPdf('annexes')" />
        }
        <p-button label="Excel (multi-feuilles)" icon="pi pi-file-excel" severity="success" [outlined]="true" (onClick)="exportExcel()" />
      </div>
      <p-selectButton [options]="tabs" optionLabel="label" optionValue="value" [(ngModel)]="tab" />
      @switch (tab) {
        @case ('bilan') {
          <div class="grid">
            <p-card header="Actif">
              <p-table [value]="bilan()?.detail?.['immobilisations'] ?? []" [size]="'small'">
                <ng-template pTemplate="header"><tr><th>Compte</th><th>Intitulé</th><th>Solde net</th></tr></ng-template>
                <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td class="num">{{ l.net | number }}</td></tr></ng-template>
              </p-table>
              <p-table [value]="bilan()?.detail?.['actifCirculant'] ?? []" [size]="'small'" styleClass="mt">
                <ng-template pTemplate="header"><tr><th>Compte</th><th>Intitulé</th><th>Solde net</th></tr></ng-template>
                <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td class="num">{{ l.net | number }}</td></tr></ng-template>
              </p-table>
              <p-table [value]="bilan()?.detail?.['tresorerie'] ?? []" [size]="'small'" styleClass="mt">
                <ng-template pTemplate="header"><tr><th>Compte</th><th>Intitulé</th><th>Solde net</th></tr></ng-template>
                <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td class="num">{{ l.net | number }}</td></tr></ng-template>
              </p-table>
              <div class="total">Total actif : {{ bilan()?.actif?.['total'] | number }}</div>
            </p-card>
            <p-card header="Passif">
              <p-table [value]="bilan()?.detail?.['fondsPropres'] ?? []" [size]="'small'">
                <ng-template pTemplate="header"><tr><th>Compte</th><th>Intitulé</th><th>Solde net</th></tr></ng-template>
                <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td class="num">{{ l.net | number }}</td></tr></ng-template>
              </p-table>
              <p-table [value]="bilan()?.detail?.['fondsAffectes'] ?? []" [size]="'small'" styleClass="mt">
                <ng-template pTemplate="header"><tr><th>Compte</th><th>Intitulé</th><th>Solde net</th></tr></ng-template>
                <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td class="num">{{ l.net | number }}</td></tr></ng-template>
              </p-table>
              <p-table [value]="bilan()?.detail?.['dettesFinancieres'] ?? []" [size]="'small'" styleClass="mt">
                <ng-template pTemplate="header"><tr><th>Compte</th><th>Intitulé</th><th>Solde net</th></tr></ng-template>
                <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td class="num">{{ l.net | number }}</td></tr></ng-template>
              </p-table>
              <div class="total">Résultat net : {{ bilan()?.resultatNet | number }}</div>
              <div class="total">Total passif : {{ bilan()?.passif?.['total'] | number }}</div>
            </p-card>
          </div>
        }
        @case ('cr') {
          <div class="grid">
            <p-card header="Revenus">
              <p-table [value]="cr()?.revenus ?? []" [size]="'small'">
                <ng-template pTemplate="header"><tr><th>Compte</th><th>Intitulé</th><th>Montant</th></tr></ng-template>
                <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td class="num">{{ -l.net | number }}</td></tr></ng-template>
              </p-table>
              <div class="total">Total revenus : {{ cr()?.totalRevenus | number }}</div>
            </p-card>
            <p-card header="Charges">
              <p-table [value]="cr()?.charges ?? []" [size]="'small'">
                <ng-template pTemplate="header"><tr><th>Compte</th><th>Intitulé</th><th>Montant</th></tr></ng-template>
                <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td class="num">{{ l.net | number }}</td></tr></ng-template>
              </p-table>
              <div class="total">Total charges : {{ cr()?.totalCharges | number }}</div>
            </p-card>
          </div>
          <p-card header="Résultat">
            <div class="total">Résultat des activités ordinaires : {{ cr()?.resultatActivitesOrdinaires | number }}</div>
            <div class="total">Résultat H.A.O. : {{ cr()?.resultatHao | number }}</div>
            <div class="total big">Résultat net de l'exercice : {{ cr()?.resultatNet | number }}</div>
          </p-card>
        }
        @case ('ter') {
          <p-card header="Tableau emplois-ressources (projets de développement)">
            <h4>Emplois — charges de fonctionnement</h4>
            <p-table [value]="ter()?.chargesFonctionnement ?? []" [size]="'small'">
              <ng-template pTemplate="header"><tr><th>Compte</th><th>Intitulé</th><th>Montant</th></tr></ng-template>
              <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td class="num">{{ l.net | number }}</td></tr></ng-template>
            </p-table>
            <h4>Ressources — fonds reçus</h4>
            <p-table [value]="ter()?.ressources ?? []" [size]="'small'">
              <ng-template pTemplate="header"><tr><th>Compte</th><th>Intitulé</th><th>Montant</th></tr></ng-template>
              <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td class="num">{{ -l.net | number }}</td></tr></ng-template>
            </p-table>
            <div class="total">Ressources : {{ ter()?.totals?.['ressources'] | number }}</div>
            <div class="total">Emplois : {{ ter()?.totals?.['emplois'] | number }}</div>
            <div class="total big">Excédent / déficit des fonds reçus sur les emplois : {{ ter()?.totals?.['excedentDeficit'] | number }}</div>
          </p-card>
        }
      }
    }
  `,
  styles: [
    `.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; align-items: start; }
     .num { text-align: right; font-variant-numeric: tabular-nums; }
     .total { font-weight: 600; margin-top: 0.75rem; }
     .big { font-size: 1.05rem; color: var(--primary-color); }
     .mt { margin-top: 1rem; }
     h4 { margin: 0.75rem 0 0.25rem; }`,
  ],
})
export class ReportsComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly store = inject(SessionStore);

  readonly tabs = [
    { label: 'Bilan', value: 'bilan' },
    { label: 'Compte de résultat', value: 'cr' },
    { label: 'Tableau emplois-ressources', value: 'ter' },
  ];
  tab = 'bilan';

  readonly bilan = signal<BilanDto | null>(null);
  readonly cr = signal<CompteResultatDto | null>(null);
  readonly ter = signal<TerDto | null>(null);

  ngOnInit() {
    this.load();
  }

  load() {
    const entity = this.store.entity();
    const fy = this.store.fiscalYearId();
    if (!entity || !fy) return;
    this.api.report<BilanDto>('bilan', entity.id, fy).subscribe((b) => this.bilan.set(b));
    this.api.report<CompteResultatDto>('compte-de-resultat', entity.id, fy).subscribe((c) => this.cr.set(c));
    this.api.report<TerDto>('tableau-emplois-ressources', entity.id, fy).subscribe((t) => this.ter.set(t));
  }

  exportPdf(name: string) {
    const entity = this.store.entity();
    const fy = this.store.fiscalYearId();
    if (!entity || !fy) return;
    this.api.downloadReport('pdf', entity.id, fy, name).then((buf) =>
      this.api.saveFile(buf, `sycebnl-${name}-${entity.name.replace(/\s+/g, '-')}.pdf`, 'application/pdf'),
    );
  }

  exportExcel() {
    const entity = this.store.entity();
    const fy = this.store.fiscalYearId();
    if (!entity || !fy) return;
    this.api.downloadReport('excel', entity.id, fy).then((buf) =>
      this.api.saveFile(buf, `sycebnl-etats-${entity.name.replace(/\s+/g, '-')}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'),
    );
  }
}
