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
import { ApiService, PurchaseInvoiceDto, SupplierDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

interface LineForm { accountCode: string; label: string; amount: number; }

@Component({
  selector: 'app-achats',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, CardModule, InputTextModule, InputNumberModule, TableModule, ToastModule, DatePickerModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Achats & fournisseurs</h2>
    @if (!store.entity()) {
      <p-card><p>Sélectionnez d'abord une entité.</p></p-card>
    } @else {
      <div class="grid">
        <p-card header="Nouveau fournisseur">
          <div class="field"><input pInputText [(ngModel)]="supCode" placeholder="Code (ex. F-001)" /></div>
          <div class="field"><input pInputText [(ngModel)]="supName" placeholder="Nom du fournisseur" /></div>
          <p-button label="Ajouter" (onClick)="createSupplier()" [loading]="busy()" />
        </p-card>
        <p-card header="Fournisseurs">
          <p-table [value]="suppliers()" dataKey="id">
            <ng-template pTemplate="header"><tr><th>Code</th><th>Nom</th><th>Compte</th></tr></ng-template>
            <ng-template pTemplate="body" let-s><tr><td>{{ s.code }}</td><td>{{ s.name }}</td><td>{{ s.accountCode }}</td></tr></ng-template>
          </p-table>
        </p-card>
      </div>

      <p-card header="Nouvelle facture d'achat">
        <div class="row">
          <select [(ngModel)]="supplierId" class="sel">
            <option value="">— Fournisseur —</option>
            @for (s of suppliers(); track s.id) { <option [value]="s.id">{{ s.code }} — {{ s.name }}</option> }
          </select>
          <input pInputText [(ngModel)]="invoiceNumber" placeholder="N° facture" />
          <p-datepicker [(ngModel)]="invoiceDate" dateFormat="dd/mm/yy" [showIcon]="true" placeholder="Date facture" />
        </div>
        <p-table [value]="lines()" dataKey="idx">
          <ng-template pTemplate="header"><tr><th>Compte de charge</th><th>Libellé</th><th>Montant HT</th></tr></ng-template>
          <ng-template pTemplate="body" let-l let-i="rowIndex">
            <tr>
              <td><input pInputText [(ngModel)]="l.accountCode" placeholder="ex. 6011" /></td>
              <td><input pInputText [(ngModel)]="l.label" /></td>
              <td><p-inputNumber [(ngModel)]="l.amount" mode="decimal" /></td>
            </tr>
          </ng-template>
        </p-table>
        <div class="actions">
          <p-button label="Ajouter une ligne" icon="pi pi-plus" [text]="true" (onClick)="addLine()" />
          <span class="total">Total HT : {{ total() | number:'1.0-0' }}</span>
          <p-button label="Créer la facture" (onClick)="createInvoice()" [loading]="busy()" [disabled]="!supplierId" />
        </div>
      </p-card>

      <p-card header="Factures d'achat">
        <p-table [value]="invoices()" dataKey="id">
          <ng-template pTemplate="header">
            <tr><th>N°</th><th>Date</th><th>Fournisseur</th><th>Total TTC</th><th>Payé</th><th>Statut</th><th></th></tr>
          </ng-template>
          <ng-template pTemplate="body" let-f>
            <tr>
              <td>{{ f.invoiceNumber }}</td><td>{{ f.invoiceDate?.slice(0, 10) }}</td><td>{{ f.supplier?.name }}</td>
              <td>{{ f.totalTTC | number:'1.0-0' }}</td><td>{{ f.paidAmount | number:'1.0-0' }}</td>
              <td>{{ f.status }}</td>
              <td>
                @if (f.status === 'DRAFT') { <p-button label="Valider" [text]="true" (onClick)="validate(f)" /> }
                @if (f.status === 'VALIDATED') { <p-button label="Régler" [text]="true" (onClick)="preparePay(f)" /> }
              </td>
            </tr>
          </ng-template>
        </p-table>
      </p-card>

      @if (payInvoice()) {
        <p-card [header]="'Règlement — ' + payInvoice()!.invoiceNumber">
          <div class="row">
            <p-datepicker [(ngModel)]="payDate" dateFormat="dd/mm/yy" [showIcon]="true" placeholder="Date paiement" />
            <p-inputNumber [(ngModel)]="payAmount" mode="decimal" placeholder="Montant" />
            <input pInputText [(ngModel)]="payAccount" placeholder="Compte (521)" />
          </div>
          <p-button label="Enregistrer le règlement" (onClick)="confirmPay()" [loading]="busy()" />
        </p-card>
      }

      <p-card header="Balance âgée fournisseurs">
        <p-button label="Actualiser" [text]="true" icon="pi pi-refresh" (onClick)="loadAging()" />
        <pre>{{ agingJson() }}</pre>
      </p-card>
    }
  `,
  styles: [
    `.grid { display: grid; grid-template-columns: 1fr 2fr; gap: 1rem; align-items: start; margin-bottom: 1rem; }
     .field { margin-bottom: 0.75rem; } .row { display: flex; gap: 0.75rem; margin-bottom: 0.75rem; flex-wrap: wrap; }
     .row input, .row p-inputnumber { width: 220px; } .sel { padding: 0.5rem; }
     .actions { display: flex; gap: 0.75rem; align-items: center; } .total { font-weight: 600; }
     pre { white-space: pre-wrap; }`,
  ],
})
export class AchatsComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly toast = inject(MessageService);
  readonly store = inject(SessionStore);

  readonly suppliers = signal<SupplierDto[]>([]);
  readonly invoices = signal<PurchaseInvoiceDto[]>([]);
  readonly lines = signal<LineForm[]>([{ accountCode: '', label: '', amount: 0 }]);
  readonly payInvoice = signal<PurchaseInvoiceDto | null>(null);
  readonly busy = signal(false);
  readonly agingJson = signal('');

  supCode = ''; supName = '';
  supplierId = ''; invoiceNumber = ''; invoiceDate: Date | null = null;
  payDate: Date | null = null; payAmount = 0; payAccount = '521';

  ngOnInit() { this.load(); }

  private entityId() { return this.store.entity()!.id; }

  load() {
    if (!this.store.entity()) return;
    this.api.suppliers(this.entityId()).subscribe((s) => this.suppliers.set(s));
    this.api.purchaseInvoices(this.entityId()).subscribe((f) => this.invoices.set(f));
  }

  addLine() { this.lines.update((l) => [...l, { accountCode: '', label: '', amount: 0 }]); }

  total() { return this.lines().reduce((s, l) => s + (l.amount || 0), 0); }

  createSupplier() {
    this.busy.set(true);
    this.api.createSupplier({ entityId: this.entityId(), code: this.supCode, name: this.supName }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Fournisseur créé' }); this.supCode = ''; this.supName = ''; this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  createInvoice() {
    this.busy.set(true);
    this.api.createPurchaseInvoice({
      entityId: this.entityId(), supplierId: this.supplierId, invoiceNumber: this.invoiceNumber,
      invoiceDate: this.toIso(this.invoiceDate), lines: this.lines(),
    }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Facture créée' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  validate(f: PurchaseInvoiceDto) {
    this.busy.set(true);
    this.api.validatePurchaseInvoice(f.id).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Facture validée (écriture passée)' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  preparePay(f: PurchaseInvoiceDto) {
    this.payInvoice.set(f);
    this.payAmount = f.totalTTC - f.paidAmount;
    this.payDate = new Date();
  }

  confirmPay() {
    const f = this.payInvoice();
    if (!f) return;
    this.busy.set(true);
    this.api.payPurchaseInvoice(f.id, { paymentDate: this.toIso(this.payDate), amount: this.payAmount, paymentAccountCode: this.payAccount }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Règlement enregistré' }); this.payInvoice.set(null); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  loadAging() {
    this.api.purchaseAging(this.entityId()).subscribe((r) => this.agingJson.set(JSON.stringify(r, null, 2)));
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
