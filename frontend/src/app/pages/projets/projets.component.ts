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
import {
  ApiService, DonorDto, DonorRegistryEntryDto, FundingGrantDto, ProjectDto,
} from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

const GRANT_CATEGORIES = [
  { label: 'Multilatéral (Banque mondiale, UE…)', value: 'MULTILATERAL' },
  { label: 'Bilatéral', value: 'BILATERAL' },
  { label: 'État', value: 'ETAT' },
  { label: 'ONG', value: 'ONG' },
  { label: 'Fondation', value: 'FONDATION' },
  { label: 'Privé', value: 'PRIVE' },
  { label: 'Autre', value: 'AUTRE' },
];

@Component({
  selector: 'app-projets',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, CardModule, InputTextModule, InputNumberModule, TableModule, ToastModule, DatePickerModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Projets & bailleurs</h2>
    @if (!store.entity()) {
      <p-card><p>Sélectionnez d'abord une entité.</p></p-card>
    } @else {
      <div class="grid3">
        <p-card header="Nouveau projet">
          <div class="field"><input pInputText [(ngModel)]="prjCode" placeholder="Code (ex. PRJ-EAU)" /></div>
          <div class="field"><input pInputText [(ngModel)]="prjName" placeholder="Nom du projet" /></div>
          <p-button label="Ajouter" (onClick)="createProject()" [loading]="busy()" />
        </p-card>
        <p-card header="Nouveau bailleur">
          <div class="field"><input pInputText [(ngModel)]="donCode" placeholder="Code (ex. BM)" /></div>
          <div class="field"><input pInputText [(ngModel)]="donName" placeholder="Nom du bailleur" /></div>
          <div class="field">
            <select [(ngModel)]="donKind" class="sel">
              <option value="BAILLEUR">Bailleur</option><option value="MEMBRE">Membre</option><option value="AUTRE">Autre</option>
            </select>
          </div>
          <p-button label="Ajouter" (onClick)="createDonor()" [loading]="busy()" />
        </p-card>
        <p-card header="Nouvelle convention de financement">
          <div class="field"><input pInputText [(ngModel)]="grNumber" placeholder="N° convention" /></div>
          <div class="field">
            <select [(ngModel)]="prjIdA" class="sel"><option value="">— Projet —</option>
              @for (p of projects(); track p.id) { <option [value]="p.id">{{ p.code }} — {{ p.name }}</option> }
            </select>
          </div>
          <div class="field">
            <select [(ngModel)]="donIdA" class="sel"><option value="">— Bailleur —</option>
              @for (d of donors(); track d.id) { <option [value]="d.id">{{ d.code }} — {{ d.name }}</option> }
            </select>
          </div>
          <div class="field">
            <select [(ngModel)]="grCategory" class="sel">
              @for (c of categories; track c.value) { <option [value]="c.value">{{ c.label }}</option> }
            </select>
          </div>
          <div class="field">
            <select [(ngModel)]="grCurrency" class="sel">
              <option value="XOF">FCFA (XOF)</option><option value="EUR">EUR</option><option value="USD">USD</option><option value="CHF">CHF</option>
            </select>
          </div>
          @if (grCurrency !== 'XOF') {
            <div class="field"><p-inputNumber [(ngModel)]="grOriginal" placeholder="Montant en devise" mode="decimal" /></div>
            <div class="field"><p-inputNumber [(ngModel)]="grRate" placeholder="Taux → FCFA" mode="decimal" [min]="0.000001" /></div>
          } @else {
            <div class="field"><p-inputNumber [(ngModel)]="grTotal" placeholder="Montant FCFA" mode="decimal" /></div>
          }
          <p-button label="Créer" (onClick)="createGrant()" [loading]="busy()" [disabled]="!prjIdA || !donIdA" />
        </p-card>
      </div>

      <p-card header="Conventions">
        <p-table [value]="grants()" dataKey="id">
          <ng-template pTemplate="header">
            <tr><th>N°</th><th>Catégorie</th><th>Devise</th><th>Montant origine</th><th>Taux</th><th>Total FCFA</th><th>Reçu</th><th>Statut</th></tr>
          </ng-template>
          <ng-template pTemplate="body" let-g>
            <tr>
              <td>{{ g.grantNumber }}</td><td>{{ g.category }}</td><td>{{ g.currency }}</td>
              <td>{{ g.originalAmount | number:'1.0-0' }}</td><td>{{ g.exchangeRate | number:'1.0-4' }}</td>
              <td>{{ g.totalAmount | number:'1.0-0' }}</td><td>{{ g.receivedAmount | number:'1.0-0' }}</td><td>{{ g.status }}</td>
            </tr>
          </ng-template>
        </p-table>
      </p-card>

      <div class="grid2">
        <p-card header="Rapport par projet">
          <select [(ngModel)]="reportProject" class="sel">
            <option value="">— Projet —</option>
            @for (p of projects(); track p.id) { <option [value]="p.id">{{ p.code }} — {{ p.name }}</option> }
          </select>
          <p-button label="Afficher" [text]="true" (onClick)="loadProjectReport()" [disabled]="!reportProject" />
          <pre>{{ projectReportJson() }}</pre>
        </p-card>
        <p-card header="Rapport par bailleur">
          <select [(ngModel)]="reportDonor" class="sel">
            <option value="">— Bailleur —</option>
            @for (d of donors(); track d.id) { <option [value]="d.id">{{ d.code }} — {{ d.name }}</option> }
          </select>
          <p-button label="Afficher" [text]="true" (onClick)="loadDonorReport()" [disabled]="!reportDonor" />
          <pre>{{ donorReportJson() }}</pre>
        </p-card>
      </div>

      <p-card header="Registre des donateurs (Art. 17 OHADA)">
        <div class="row">
          <input pInputText [(ngModel)]="drName" placeholder="Donateur (nom ou dénomination)" />
          <select [(ngModel)]="drType" class="sel"><option value="PP">Personne physique</option><option value="PM">Personne morale</option></select>
          @if (drType === 'PP') { <input pInputText [(ngModel)]="drDomicile" placeholder="Domicile (obligatoire)" /> }
          @else { <input pInputText [(ngModel)]="drReg" placeholder="N° Immat./NIF (obligatoire)" /> }
        </div>
        <div class="row">
          <select [(ngModel)]="drNature" class="sel">
            <option value="NUMERAIRE">Numéraire</option><option value="NATURE">Nature</option>
            <option value="PRESTATION">Prestation</option><option value="SUBVENTION_PUBLIQUE">Subvention publique</option>
          </select>
          <p-inputNumber [(ngModel)]="drValorization" placeholder="Valorisation FCFA (valeur vénale si nature)" mode="decimal" />
          <select [(ngModel)]="drAllocation" class="sel">
            <option value="LIBRES">Fonds libres</option><option value="AFFECTE">Projet dédié</option>
          </select>
          @if (drAllocation === 'AFFECTE') {
            <select [(ngModel)]="drProject" class="sel"><option value="">— Projet dédié —</option>
              @for (p of projects(); track p.id) { <option [value]="p.id">{{ p.code }}</option> }
            </select>
          }
        </div>
        <div class="row">
          <p-datepicker [(ngModel)]="drDate" dateFormat="yy-mm-dd" [showIcon]="true" placeholder="Date de réception" />
          <input pInputText [(ngModel)]="drPiece" placeholder="Réf. pièce comptable" />
          @if (drNature === 'SUBVENTION_PUBLIQUE') { <input pInputText [(ngModel)]="drConvention" placeholder="Réf. convention (obligatoire)" /> }
          <label class="chk"><input type="checkbox" [(ngModel)]="drPublic" /> Collecte publique / quête</label>
          @if (drPublic) { <input pInputText [(ngModel)]="drPv" placeholder="Réf. PV de comptage (obligatoire)" /> }
        </div>
        <div class="row">
          <label class="chk"><input type="checkbox" [(ngModel)]="drLegacy" /> Legs / donation par acte notarié</label>
          @if (drLegacy) {
            <input pInputText [(ngModel)]="drNotarial" placeholder="Réf. acte notarié (obligatoire)" />
            <input pInputText [(ngModel)]="drAcceptance" placeholder="Réf. PV d'acceptation du CA (obligatoire)" />
          }
        </div>
        <p-button label="Inscrire au registre" (onClick)="createRegistryEntry()" [loading]="busy()" />
      </p-card>

      <p-card header="Registre des donateurs">
        <div class="actions">
          <p-button label="Exporter (CSV Art. 17)" icon="pi pi-download" [text]="true" (onClick)="exportRegistry()" />
          <span class="total">{{ registrySummary() }}</span>
        </div>
        <p-table [value]="registry()" dataKey="id">
          <ng-template pTemplate="header">
            <tr><th>N°</th><th>Date</th><th>Donateur</th><th>Type</th><th>Nature</th><th>Valorisation FCFA</th><th>Affectation</th><th>Réf.</th></tr>
          </ng-template>
          <ng-template pTemplate="body" let-r>
            <tr>
              <td>{{ r.ordinal }}</td><td>{{ r.receivedAt?.slice(0, 10) }}</td><td>{{ r.donorName }}</td><td>{{ r.donorType }}</td>
              <td>{{ r.nature }}</td><td>{{ r.valorizationXof | number:'1.0-0' }}</td>
              <td>{{ r.allocation === 'AFFECTE' ? 'Projet dédié' : 'Fonds libres' }}</td>
              <td>{{ r.conventionRef || r.accountingPieceRef }}</td>
            </tr>
          </ng-template>
        </p-table>
      </p-card>
    }
  `,
  styles: [
    `.grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; align-items: start; margin-bottom: 1rem; }
     .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; }
     .field { margin-bottom: 0.75rem; } .field input, .field p-inputnumber { width: 100%; }
     .row { display: flex; gap: 0.75rem; margin-bottom: 0.75rem; flex-wrap: wrap; align-items: center; }
     .sel { padding: 0.5rem; } .chk { display: flex; gap: 0.4rem; align-items: center; }
     .actions { display: flex; gap: 0.75rem; align-items: center; margin-bottom: 0.5rem; }
     pre { white-space: pre-wrap; }`,
  ],
})
export class ProjetsComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly toast = inject(MessageService);
  readonly store = inject(SessionStore);

  readonly categories = GRANT_CATEGORIES;

  readonly projects = signal<ProjectDto[]>([]);
  readonly donors = signal<DonorDto[]>([]);
  readonly grants = signal<FundingGrantDto[]>([]);
  readonly registry = signal<DonorRegistryEntryDto[]>([]);
  readonly registryTotal = signal(0);
  readonly busy = signal(false);
  readonly projectReportJson = signal('');
  readonly donorReportJson = signal('');

  prjCode = ''; prjName = '';
  donCode = ''; donName = ''; donKind = 'BAILLEUR';
  grNumber = ''; prjIdA = ''; donIdA = ''; grCategory = 'MULTILATERAL';
  grCurrency = 'XOF'; grOriginal = 0; grRate = 1; grTotal = 0;
  reportProject = ''; reportDonor = '';

  drName = ''; drType = 'PP'; drDomicile = ''; drReg = '';
  drNature = 'NUMERAIRE'; drValorization = 0; drAllocation = 'LIBRES'; drProject = '';
  drDate: Date | null = null; drPiece = ''; drConvention = '';
  drPublic = false; drPv = ''; drLegacy = false; drNotarial = ''; drAcceptance = '';

  ngOnInit() { this.load(); }

  private entityId() { return this.store.entity()!.id; }

  load() {
    if (!this.store.entity()) return;
    this.api.projects(this.entityId()).subscribe((p) => this.projects.set(p));
    this.api.donors(this.entityId()).subscribe((d) => this.donors.set(d));
    this.api.grants(this.entityId()).subscribe((g) => this.grants.set(g));
    this.reloadRegistry();
  }

  private fy() { return this.store.fiscalYearId() || undefined; }

  reloadRegistry() {
    this.api.donorRegistry(this.entityId(), this.fy()).subscribe((r) => {
      this.registry.set(r);
      this.registryTotal.set(r.reduce((s, e) => s + Number(e.valorizationXof), 0));
    });
  }

  registrySummary() {
    const t = this.registryTotal();
    return t ? `Total valorisation : ${t.toLocaleString('fr-FR')} FCFA (${this.registry().length} dons)` : '';
  }

  createProject() {
    this.busy.set(true);
    this.api.createProject({ entityId: this.entityId(), code: this.prjCode, name: this.prjName }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Projet créé' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  createDonor() {
    this.busy.set(true);
    this.api.createDonor({ entityId: this.entityId(), code: this.donCode, name: this.donName, kind: this.donKind }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Bailleur créé' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  createGrant() {
    this.busy.set(true);
    const input: Record<string, unknown> = {
      entityId: this.entityId(), donorId: this.donIdA, projectId: this.prjIdA,
      grantNumber: this.grNumber, category: this.grCategory, currency: this.grCurrency,
    };
    if (this.grCurrency !== 'XOF') {
      input['originalAmount'] = this.grOriginal;
      input['exchangeRate'] = this.grRate;
    } else {
      input['totalAmount'] = this.grTotal;
    }
    this.api.createGrant(input).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Convention créée' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  loadProjectReport() {
    this.api.projectReport(this.reportProject, this.entityId(), this.fy())
      .subscribe((r) => this.projectReportJson.set(JSON.stringify(r, null, 2)));
  }

  loadDonorReport() {
    this.api.donorReport(this.reportDonor, this.entityId(), this.fy())
      .subscribe((r) => this.donorReportJson.set(JSON.stringify(r, null, 2)));
  }

  createRegistryEntry() {
    this.busy.set(true);
    const input: Record<string, unknown> = {
      entityId: this.entityId(), receivedAt: this.toIso(this.drDate), donorName: this.drName, donorType: this.drType,
      nature: this.drNature, valorizationXof: this.drValorization, allocation: this.drAllocation,
      accountingPieceRef: this.drPiece || undefined,
    };
    if (this.drType === 'PP') input['domicile'] = this.drDomicile;
    else input['registrationNumber'] = this.drReg;
    if (this.drAllocation === 'AFFECTE') input['projectId'] = this.drProject;
    if (this.drNature === 'SUBVENTION_PUBLIQUE') input['conventionRef'] = this.drConvention;
    if (this.drPublic) { input['isPublicCollection'] = true; input['pvReference'] = this.drPv; }
    if (this.drLegacy) {
      input['isLegacy'] = true;
      input['notarialActRef'] = this.drNotarial;
      input['acceptancePvRef'] = this.drAcceptance;
    }
    this.api.createDonorRegistryEntry(input).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Don inscrit au registre' }); this.busy.set(false); this.reloadRegistry(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  exportRegistry() {
    this.api.donorRegistryExport(this.entityId(), this.fy()).subscribe((csv) => {
      this.api.downloadCsv('registre-donateurs.csv', csv);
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
