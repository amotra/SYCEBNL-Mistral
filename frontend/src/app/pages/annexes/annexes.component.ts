import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ApiService, AnnexesDto, AnnexesSmtDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

@Component({
  selector: 'app-annexes',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule, TableModule, ToastModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Annexes aux états financiers</h2>
    @if (!store.entity() || !store.fiscalYearId()) {
      <p-card><p>Sélectionnez d'abord une entité et un exercice.</p></p-card>
    } @else {
      <div class="no-print">
        <p-button label="Actualiser" icon="pi pi-refresh" [text]="true" (onClick)="load()" />
        <p-button label="PDF" icon="pi pi-file-pdf" severity="danger" [outlined]="true" (onClick)="exportPdf()" />
        <p-button label="Imprimer" icon="pi pi-print" [text]="true" (onClick)="print()" />
      </div>

      @if (isSmt()) { <h3>Annexes SMT — {{ $any(data())?.entity?.name }} ({{ $any(data())?.fiscalYear?.code }})</h3> }
      @else { <h3>Annexes système normal — {{ $any(data())?.entity?.name }} ({{ $any(data())?.fiscalYear?.code }})</h3> }

      @if (isSmt()) {
        <p-card header="Livre de trésorerie (caisse et banque)">
          <p-table [value]="$any(data())?.livreTresorerie ?? []">
            <ng-template pTemplate="header"><tr><th>Date</th><th>Pièce</th><th>Libellé</th><th>Entrées</th><th>Sorties</th></tr></ng-template>
            <ng-template pTemplate="body" let-r>
              <tr><td>{{ r.date }}</td><td>{{ r.piece }}</td><td>{{ r.description }}</td><td>{{ r.entree | number:'1.0-0' }}</td><td>{{ r.sortie | number:'1.0-0' }}</td></tr>
            </ng-template>
            <ng-template pTemplate="footer">
              <tr><td colspan="3"><b>Trésorerie fin d'exercice</b></td><td colspan="2"><b>{{ $any(data())?.tresorerieFinExercice | number:'1.0-0' }}</b></td></tr>
            </ng-template>
          </p-table>
        </p-card>
        <p-card header="Créances">
          <p-table [value]="$any(data())?.creances ?? []">
            <ng-template pTemplate="header"><tr><th>Compte</th><th>Libellé</th><th>Montant</th></tr></ng-template>
            <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td>{{ l.net | number:'1.0-0' }}</td></tr></ng-template>
          </p-table>
        </p-card>
        <p-card header="Dettes">
          <p-table [value]="$any(data())?.dettes ?? []">
            <ng-template pTemplate="header"><tr><th>Compte</th><th>Libellé</th><th>Montant</th></tr></ng-template>
            <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td>{{ l.net | number:'1.0-0' }}</td></tr></ng-template>
          </p-table>
        </p-card>
        <p-card header="Fonds (dotations, fonds affectés, bailleurs)">
          <p-table [value]="$any(data())?.fonds ?? []">
            <ng-template pTemplate="header"><tr><th>Compte</th><th>Libellé</th><th>Solde</th></tr></ng-template>
            <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td>{{ -l.net | number:'1.0-0' }}</td></tr></ng-template>
          </p-table>
        </p-card>
      } @else {
        <p-card header="Annexe — Immobilisations">
          <p-table [value]="$any(data())?.immobilisations?.lignes ?? []">
            <ng-template pTemplate="header"><tr><th>Compte</th><th>Brut</th><th>Amortissements</th><th>Net</th></tr></ng-template>
            <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.brut | number:'1.0-0' }}</td><td>{{ l.amortissements | number:'1.0-0' }}</td><td>{{ l.net | number:'1.0-0' }}</td></tr></ng-template>
            <ng-template pTemplate="footer">
              <tr><td><b>Totaux</b></td><td><b>{{ $any(data())?.immobilisations?.totaux?.brut | number:'1.0-0' }}</b></td><td><b>{{ $any(data())?.immobilisations?.totaux?.amortissements | number:'1.0-0' }}</b></td><td><b>{{ $any(data())?.immobilisations?.totaux?.net | number:'1.0-0' }}</b></td></tr>
            </ng-template>
          </p-table>
        </p-card>
        <p-card header="Annexe — Dotations aux amortissements de l'exercice">
          <p-table [value]="$any(data())?.amortissementsExercice?.lignes ?? []">
            <ng-template pTemplate="header"><tr><th>Immobilisation</th><th>Libellé</th><th>Compte</th><th>Dotation</th></tr></ng-template>
            <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td>{{ l.accountCode }}</td><td>{{ l.dotation | number:'1.0-0' }}</td></tr></ng-template>
            <ng-template pTemplate="footer">
              <tr><td colspan="3"><b>Total dotations</b></td><td><b>{{ $any(data())?.amortissementsExercice?.total | number:'1.0-0' }}</b></td></tr>
            </ng-template>
          </p-table>
        </p-card>
        <p-card header="Annexe — Créances et dettes">
          <div class="cols">
            <div>
              <h4>Créances (clients)</h4>
              <p-table [value]="$any(data())?.creancesDettes?.creances ?? []">
                <ng-template pTemplate="header"><tr><th>Compte</th><th>Montant</th></tr></ng-template>
                <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.net | number:'1.0-0' }}</td></tr></ng-template>
                <ng-template pTemplate="footer"><tr><td><b>Total</b></td><td><b>{{ $any(data())?.creancesDettes?.totaux?.creances | number:'1.0-0' }}</b></td></tr></ng-template>
              </p-table>
            </div>
            <div>
              <h4>Dettes (fournisseurs)</h4>
              <p-table [value]="$any(data())?.creancesDettes?.dettes ?? []">
                <ng-template pTemplate="header"><tr><th>Compte</th><th>Montant</th></tr></ng-template>
                <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.net | number:'1.0-0' }}</td></tr></ng-template>
                <ng-template pTemplate="footer"><tr><td><b>Total</b></td><td><b>{{ $any(data())?.creancesDettes?.totaux?.dettes | number:'1.0-0' }}</b></td></tr></ng-template>
              </p-table>
            </div>
          </div>
        </p-card>
        <p-card header="Annexe — Fonds dédiés et subventions">
          <p-table [value]="$any(data())?.fondsDedies?.comptes ?? []">
            <ng-template pTemplate="header"><tr><th>Compte</th><th>Libellé</th><th>Solde créditeur</th></tr></ng-template>
            <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td>{{ -l.net | number:'1.0-0' }}</td></tr></ng-template>
            <ng-template pTemplate="footer"><tr><td colspan="2"><b>Total fonds dédiés</b></td><td><b>{{ $any(data())?.fondsDedies?.total | number:'1.0-0' }}</b></td></tr></ng-template>
          </p-table>
          <h4>Fonds reçus par bailleur (exercice)</h4>
          <p-table [value]="$any(data())?.fondsDedies?.parBailleur ?? []">
            <ng-template pTemplate="header"><tr><th>Code</th><th>Bailleur</th><th>Fonds reçus</th></tr></ng-template>
            <ng-template pTemplate="body" let-b><tr><td>{{ b.code }}</td><td>{{ b.name }}</td><td>{{ b.montant | number:'1.0-0' }}</td></tr></ng-template>
          </p-table>
        </p-card>
        <p-card header="Annexe — Trésorerie">
          <p-table [value]="$any(data())?.tresorerie?.comptes ?? []">
            <ng-template pTemplate="header"><tr><th>Compte</th><th>Libellé</th><th>Solde</th></tr></ng-template>
            <ng-template pTemplate="body" let-l><tr><td>{{ l.code }}</td><td>{{ l.label }}</td><td>{{ l.net | number:'1.0-0' }}</td></tr></ng-template>
            <ng-template pTemplate="footer"><tr><td colspan="2"><b>Total trésorerie</b></td><td><b>{{ $any(data())?.tresorerie?.total | number:'1.0-0' }}</b></td></tr></ng-template>
          </p-table>
        </p-card>
        <p-card header="Annexe — Effectif et masse salariale">
          <table class="kv">
            <tr><th>Effectif payé</th><td>{{ $any(data())?.masseSalariale?.effectif }}</td></tr>
            <tr><th>Brut</th><td>{{ $any(data())?.masseSalariale?.brut | number:'1.0-0' }}</td></tr>
            <tr><th>CNSS salarié</th><td>{{ $any(data())?.masseSalariale?.cnssEmployee | number:'1.0-0' }}</td></tr>
            <tr><th>CNSS employeur</th><td>{{ $any(data())?.masseSalariale?.cnssEmployer | number:'1.0-0' }}</td></tr>
            <tr><th>ITS</th><td>{{ $any(data())?.masseSalariale?.its | number:'1.0-0' }}</td></tr>
            <tr><th>Net payé</th><td>{{ $any(data())?.masseSalariale?.net | number:'1.0-0' }}</td></tr>
            <tr><th>Coût employeur total</th><td><b>{{ $any(data())?.masseSalariale?.coutEmployeur | number:'1.0-0' }}</b></td></tr>
          </table>
        </p-card>
        <p-card header="Annexe — Dons reçus (registre Art. 17)">
          <p-table [value]="$any(data())?.donsRecus?.parNature ?? []">
            <ng-template pTemplate="header"><tr><th>Nature</th><th>Valorisation FCFA</th></tr></ng-template>
            <ng-template pTemplate="body" let-n><tr><td>{{ n.nature }}</td><td>{{ n.montant | number:'1.0-0' }}</td></tr></ng-template>
            <ng-template pTemplate="footer"><tr><td><b>Total ({{ $any(data())?.donsRecus?.count }} dons)</b></td><td><b>{{ $any(data())?.donsRecus?.total | number:'1.0-0' }}</b></td></tr></ng-template>
          </p-table>
        </p-card>
      }
    }
  `,
  styles: [
    `p-card { display: block; margin-bottom: 1rem; }
     .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
     .kv { width: 100%; } .kv th { text-align: left; padding: 0.35rem; } .kv td { padding: 0.35rem; }
     @media print { .no-print { display: none; } aside { display: none !important; } }`,
  ],
})
export class AnnexesComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly store = inject(SessionStore);
  readonly data = signal<AnnexesDto | AnnexesSmtDto | null>(null);

  ngOnInit() { this.load(); }

  isSmt() { return this.store.entity()?.system === 'SMT'; }

  load() {
    const entityId = this.store.entity()?.id;
    const fiscalYearId = this.store.fiscalYearId();
    if (!entityId || !fiscalYearId) return;
    if (this.isSmt()) {
      this.api.annexesSmt(entityId, fiscalYearId).subscribe((d) => this.data.set(d));
    } else {
      this.api.annexes(entityId, fiscalYearId).subscribe((d) => this.data.set(d));
    }
  }

  print() { window.print(); }

  exportPdf() {
    const entity = this.store.entity();
    const fy = this.store.fiscalYearId();
    if (!entity || !fy) return;
    const name = this.isSmt() ? 'annexes-smt' : 'annexes';
    this.api.downloadReport('pdf', entity.id, fy, name).then((buf) =>
      this.api.saveFile(buf, `sycebnl-${name}-${entity.name.replace(/\s+/g, '-')}.pdf`, 'application/pdf'),
    );
  }
}
