import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { InputNumberModule } from 'primeng/inputnumber';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ApiService, FixedAssetDto, ScheduleRowDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

@Component({
  selector: 'app-immobilisations',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, CardModule, InputTextModule, InputNumberModule, TableModule, ToastModule, DatePickerModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Immobilisations & amortissements</h2>
    @if (!store.entity()) {
      <p-card><p>Sélectionnez d'abord une entité.</p></p-card>
    } @else {
      <div class="grid">
        <p-card header="Nouvelle immobilisation">
          <div class="field"><input pInputText [(ngModel)]="code" placeholder="Code (ex. IMO-001)" /></div>
          <div class="field"><input pInputText [(ngModel)]="label" placeholder="Libellé" /></div>
          <div class="field"><input pInputText [(ngModel)]="accountCode" placeholder="Compte (ex. 222)" /></div>
          <div class="field"><p-datepicker [(ngModel)]="acquisitionDate" dateFormat="dd/mm/yy" [showIcon]="true" placeholder="Date d'acquisition" /></div>
          <div class="field"><p-inputNumber [(ngModel)]="amount" placeholder="Montant" mode="decimal" /></div>
          <div class="field"><p-inputNumber [(ngModel)]="usefulLifeYears" placeholder="Durée (années)" mode="decimal" [min]="1" /></div>
          <div class="field">
            <label class="chk"><input type="checkbox" [(ngModel)]="postAcquisition" /> Passer l'écriture d'acquisition</label>
          </div>
          <p-button label="Enregistrer" (onClick)="create()" [loading]="busy()" />
        </p-card>
        <p-card header="Parc immobilisé">
          <p-table [value]="assets()" dataKey="id">
            <ng-template pTemplate="header">
              <tr><th>Code</th><th>Libellé</th><th>Compte</th><th>Acquisition</th><th>Montant</th><th>Durée</th><th>Statut</th><th></th></tr>
            </ng-template>
            <ng-template pTemplate="body" let-a>
              <tr>
                <td>{{ a.code }}</td><td>{{ a.label }}</td><td>{{ a.accountCode }}</td>
                <td>{{ a.acquisitionDate?.slice(0, 10) }}</td>
                <td>{{ a.amount | number:'1.0-0' }}</td>
                <td>{{ a.usefulLifeYears }} ans</td>
                <td>{{ statusLabel(a.status) }}</td>
                <td>
                  <p-button icon="pi pi-calendar" label="Plan" [text]="true" (onClick)="showSchedule(a)" />
                  @if (a.status === 'IN_SERVICE') {
                    <p-button icon="pi pi-times" label="Cession" [text]="true" severity="warn" (onClick)="prepareDisposal(a)" />
                  }
                </td>
              </tr>
            </ng-template>
          </p-table>
          <p-button label="Passer les amortissements de l'exercice" (onClick)="runAmortizations()" [loading]="busy()" />
        </p-card>
      </div>

      @if (schedule()) {
        <p-card header="Plan d'amortissement linéaire">
          <p-table [value]="schedule()!" dataKey="year">
            <ng-template pTemplate="header">
              <tr><th>Exercice</th><th>Début</th><th>Fin</th><th>Base</th><th>Annuité</th><th>Cumul</th><th>VNC</th></tr>
            </ng-template>
            <ng-template pTemplate="body" let-r>
              <tr>
                <td>{{ r.year }}</td><td>{{ r.startDate?.slice(0, 10) }}</td><td>{{ r.endDate?.slice(0, 10) }}</td>
                <td>{{ r.baseAmount | number:'1.0-0' }}</td><td>{{ r.amortization | number:'1.0-0' }}</td>
                <td>{{ r.cumulative | number:'1.0-0' }}</td><td>{{ r.netValue | number:'1.0-0' }}</td>
              </tr>
            </ng-template>
          </p-table>
        </p-card>
      }

      @if (disposalAsset()) {
        <p-card [header]="'Cession — ' + disposalAsset()!.label">
          <div class="field"><p-datepicker [(ngModel)]="disposalDate" dateFormat="dd/mm/yy" [showIcon]="true" placeholder="Date de cession" /></div>
          <div class="field"><p-inputNumber [(ngModel)]="disposalAmount" placeholder="Produit de cession" mode="decimal" /></div>
          <div class="field"><input pInputText [(ngModel)]="paymentAccountCode" placeholder="Compte de trésorerie (ex. 521)" /></div>
          <p-button label="Enregistrer la cession" severity="warn" (onClick)="confirmDisposal()" [loading]="busy()" />
        </p-card>
      }
    }
  `,
  styles: [
    `.grid { display: grid; grid-template-columns: 1fr 2fr; gap: 1rem; align-items: start; margin-bottom: 1rem; }
     .field { margin-bottom: 0.75rem; } .field input, .field p-inputnumber { width: 100%; }
     .chk { display: flex; gap: 0.5rem; align-items: center; }`,
  ],
})
export class ImmobilisationsComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly toast = inject(MessageService);
  readonly store = inject(SessionStore);

  readonly assets = signal<FixedAssetDto[]>([]);
  readonly schedule = signal<ScheduleRowDto[] | null>(null);
  readonly disposalAsset = signal<FixedAssetDto | null>(null);
  readonly busy = signal(false);

  code = ''; label = ''; accountCode = ''; acquisitionDate: Date | null = null; amount = 0;
  usefulLifeYears = 5; postAcquisition = true;
  disposalDate: Date | null = null; disposalAmount = 0; paymentAccountCode = '521';

  ngOnInit() { this.load(); }

  load() {
    const entityId = this.store.entity()?.id;
    if (!entityId) return;
    this.api.assets(entityId).subscribe((a) => this.assets.set(a));
  }

  statusLabel(status: string) {
    return status === 'IN_SERVICE' ? 'En service' : status === 'DISPOSED' ? 'Cédée' : status;
  }

  create() {
    const entityId = this.store.entity()!.id;
    this.busy.set(true);
    this.api.createAsset({
      entityId, code: this.code, label: this.label, accountCode: this.accountCode,
      acquisitionDate: this.toIso(this.acquisitionDate), amount: this.amount, usefulLifeYears: this.usefulLifeYears,
      postAcquisition: this.postAcquisition,
    }).subscribe({
      next: () => {
        this.toast.add({ severity: 'success', summary: 'Immobilisation enregistrée' });
        this.busy.set(false); this.load();
      },
      error: (e: unknown) => {
        this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) });
        this.busy.set(false);
      },
    });
  }

  showSchedule(asset: FixedAssetDto) {
    this.api.assetSchedule(asset.id).subscribe((rows) => this.schedule.set(rows));
  }

  prepareDisposal(asset: FixedAssetDto) {
    this.disposalAsset.set(asset);
    this.disposalDate = null; this.disposalAmount = 0;
  }

  confirmDisposal() {
    const asset = this.disposalAsset();
    if (!asset) return;
    this.busy.set(true);
    this.api.disposeAsset(asset.id, {
      disposalDate: this.toIso(this.disposalDate), disposalAmount: this.disposalAmount,
      paymentAccountCode: this.paymentAccountCode,
    }).subscribe({
      next: () => {
        this.toast.add({ severity: 'success', summary: 'Cession comptabilisée' });
        this.disposalAsset.set(null); this.busy.set(false); this.load();
      },
      error: (e: unknown) => {
        this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) });
        this.busy.set(false);
      },
    });
  }

  runAmortizations() {
    const fiscalYearId = this.store.fiscalYearId();
    if (!fiscalYearId) {
      this.toast.add({ severity: 'warn', summary: 'Sélectionnez un exercice' });
      return;
    }
    this.busy.set(true);
    this.api.runAmortizations({ entityId: this.store.entity()!.id, fiscalYearId }).subscribe({
      next: () => {
        this.toast.add({ severity: 'success', summary: 'Amortissements passés' });
        this.busy.set(false); this.load();
      },
      error: (e: unknown) => {
        this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) });
        this.busy.set(false);
      },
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
