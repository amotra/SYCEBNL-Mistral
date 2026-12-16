import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ApiService, DonorDto, RapportBailleurDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

@Component({
  selector: 'app-rapport-bailleur',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, CardModule, TableModule, ToastModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Rapport bailleur (format imprimable)</h2>
    @if (!store.entity() || !store.fiscalYearId()) {
      <p-card><p>Sélectionnez d'abord une entité et un exercice.</p></p-card>
    } @else {
      <div class="no-print">
        <select [(ngModel)]="donorId" class="sel">
          <option value="">— Bailleur —</option>
          @for (d of donors(); track d.id) { <option [value]="d.id">{{ d.code }} — {{ d.name }}</option> }
        </select>
        <p-button label="Générer" (onClick)="load()" [disabled]="!donorId" />
        <p-button label="PDF" icon="pi pi-file-pdf" severity="danger" [outlined]="true" (onClick)="exportPdf()" [disabled]="!donorId" />
        <p-button label="Imprimer / PDF" icon="pi pi-print" [text]="true" (onClick)="print()" [disabled]="!rapport()" />
      </div>

      @if (rapport(); as r) {
        <div class="report">
          <div class="header">
            <h3>{{ r.entete.titre }}</h3>
            <p><b>{{ r.entete.entity.name }}</b> — NINEA : {{ r.entete.entity.ninea || '—' }}<br/>
            {{ r.entete.entity.address }} {{ r.entete.entity.country }}<br/>
            Exercice du {{ r.entete.exercice.startDate }} au {{ r.entete.exercice.endDate }}</p>
          </div>

          <h4>I. Conventions de financement</h4>
          <p-table [value]="r.conventions">
            <ng-template pTemplate="header"><tr><th>N°</th><th>Catégorie</th><th>Devise</th><th>Montant origine</th><th>Taux</th><th>Engagé FCFA</th><th>Statut</th></tr></ng-template>
            <ng-template pTemplate="body" let-g>
              <tr><td>{{ g.grantNumber }}</td><td>{{ g.category }}</td><td>{{ g.currency }}</td><td>{{ g.originalAmount | number:'1.0-0' }}</td><td>{{ g.exchangeRate | number:'1.0-4' }}</td><td>{{ g.totalAmount | number:'1.0-0' }}</td><td>{{ g.status }}</td></tr>
            </ng-template>
          </p-table>

          <h4>II. Synthèse financière</h4>
          <table class="kv">
            <tr><th>Total engagé (conventions)</th><td>{{ r.synthese.totalEngage | number:'1.0-0' }}</td></tr>
            <tr><th>Fonds reçus</th><td>{{ r.synthese.fondsRecus | number:'1.0-0' }}</td></tr>
            <tr><th>Total dépensé</th><td>{{ r.synthese.totalDepense | number:'1.0-0' }}</td></tr>
            <tr><th>Solde disponible</th><td><b>{{ r.synthese.solde | number:'1.0-0' }}</b></td></tr>
            <tr><th>Taux d'exécution</th><td>@if (r.synthese.tauxExecution !== null) { {{ r.synthese.tauxExecution }} % } @else { — }</td></tr>
          </table>

          <h4>III. Dépenses par nature économique</h4>
          <p-table [value]="r.depensesParNature">
            <ng-template pTemplate="header"><tr><th>Classe</th><th>Nature</th><th>Montant</th></tr></ng-template>
            <ng-template pTemplate="body" let-n><tr><td>{{ n.code }}</td><td>{{ n.label }}</td><td>{{ n.montant | number:'1.0-0' }}</td></tr></ng-template>
            <ng-template pTemplate="footer"><tr><td colspan="2"><b>Total</b></td><td><b>{{ r.synthese.totalDepense | number:'1.0-0' }}</b></td></tr></ng-template>
          </p-table>

          <h4>IV. Dépenses par projet</h4>
          <p-table [value]="r.depensesParProjet">
            <ng-template pTemplate="header"><tr><th>Projet</th><th>Libellé</th><th>Montant</th></tr></ng-template>
            <ng-template pTemplate="body" let-p><tr><td>{{ p.code }}</td><td>{{ p.name }}</td><td>{{ p.montant | number:'1.0-0' }}</td></tr></ng-template>
          </p-table>

          <h4>V. Chronologie des mouvements</h4>
          <p-table [value]="r.chronologie">
            <ng-template pTemplate="header"><tr><th>Date</th><th>Pièce</th><th>Libellé</th><th>Projet</th><th>Montant</th></tr></ng-template>
            <ng-template pTemplate="body" let-c><tr><td>{{ c.date }}</td><td>{{ c.piece }}</td><td>{{ c.description }}</td><td>{{ c.projet }}</td><td>{{ c.montant | number:'1.0-0' }}</td></tr></ng-template>
          </p-table>

          <div class="signatures">
            @for (s of r.signatures; track s) {
              <div class="sig"><b>{{ s }}</b><div class="line"></div><span>Nom, date et signature</span></div>
            }
          </div>
        </div>
      }
    }
  `,
  styles: [
    `.no-print { display: flex; gap: 0.75rem; align-items: center; margin-bottom: 1rem; }
     .sel { padding: 0.5rem; }
     .report { background: white; padding: 1.5rem; border: 1px solid var(--surface-border); }
     .header { text-align: center; margin-bottom: 1rem; }
     .kv { width: 100%; margin-bottom: 1rem; } .kv th { text-align: left; padding: 0.4rem; } .kv td { padding: 0.4rem; }
     h4 { margin: 1rem 0 0.5rem; }
     .signatures { display: flex; gap: 3rem; justify-content: space-between; margin-top: 2rem; }
     .sig { text-align: center; } .sig .line { border-top: 1px solid #333; margin: 2.5rem 0 0.25rem; width: 220px; }
     .sig span { font-size: 0.75rem; color: #666; }
     @media print { .no-print { display: none; } aside { display: none !important; } .report { border: none; } }`,
  ],
})
export class RapportBailleurComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly toast = inject(MessageService);
  readonly store = inject(SessionStore);

  readonly donors = signal<DonorDto[]>([]);
  readonly rapport = signal<RapportBailleurDto | null>(null);
  donorId = '';

  ngOnInit() {
    if (this.store.entity()) {
      this.api.donors(this.store.entity()!.id).subscribe((d) => this.donors.set(d));
    }
  }

  load() {
    if (!this.donorId) return;
    this.api.rapportBailleurFormate(this.store.entity()!.id, this.donorId, this.store.fiscalYearId()).subscribe({
      next: (r) => this.rapport.set(r),
      error: () => this.toast.add({ severity: 'error', summary: 'Erreur', detail: 'Génération impossible' }),
    });
  }

  print() { window.print(); }

  exportPdf() {
    const entity = this.store.entity();
    const fy = this.store.fiscalYearId();
    if (!entity || !fy || !this.donorId) return;
    this.api.downloadReport('pdf', entity.id, fy, 'bailleur', this.donorId).then((buf) =>
      this.api.saveFile(buf, `sycebnl-rapport-bailleur-${entity.name.replace(/\s+/g, '-')}.pdf`, 'application/pdf'),
    );
  }
}
