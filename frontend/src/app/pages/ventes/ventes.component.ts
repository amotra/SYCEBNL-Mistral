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
import { ApiService, ClientDto, ClientInvoiceDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

interface LineForm { accountCode: string; label: string; amount: number; }

@Component({
  selector: 'app-ventes',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, CardModule, InputTextModule, InputNumberModule, TableModule, ToastModule, DatePickerModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Ventes & clients</h2>
    @if (!store.entity()) {
      <p-card><p>Sélectionnez d'abord une entité.</p></p-card>
    } @else {
      <div class="grid">
        <p-card header="Nouveau client">
          <div class="field"><input pInputText [(ngModel)]="cliCode" placeholder="Code (ex. C-001)" /></div>
          <div class="field"><input pInputText [(ngModel)]="cliName" placeholder="Nom du client" /></div>
          <p-button label="Ajouter" (onClick)="createClient()" [loading]="busy()" />
        </p-card>
        <p-card header="Clients">
          <p-table [value]="clients()" dataKey="id">
            <ng-template pTemplate="header"><tr><th>Code</th><th>Nom</th><th>Compte</th></tr></ng-template>
            <ng-template pTemplate="body" let-c><tr><td>{{ c.code }}</td><td>{{ c.name }}</td><td>{{ c.accountCode }}</td></tr></ng-template>
          </p-table>
        </p-card>
      </div>

      <p-card header="Nouvelle facture de vente">
        <div class="row">
          <select [(ngModel)]="clientId" class="sel">
            <option value="">— Client —</option>
            @for (c of clients(); track c.id) { <option [value]="c.id">{{ c.code }} — {{ c.name }}</option> }
          </select>
          <input pInputText [(ngModel)]="invoiceNumber" placeholder="N° facture" />
          <p-datepicker [(ngModel)]="invoiceDate" dateFormat="yy-mm-dd" [showIcon]="true" placeholder="Date facture" />
        </div>
        <p-table [value]="lines()" dataKey="idx">
          <ng-template pTemplate="header"><tr><th>Compte de produit</th><th>Libellé</th><th>Montant HT</th></tr></ng-template>
          <ng-template pTemplate="body" let-l>
            <tr>
              <td><input pInputText [(ngModel)]="l.accountCode" placeholder="ex. 7011" /></td>
              <td><input pInputText [(ngModel)]="l.label" /></td>
              <td><p-inputNumber [(ngModel)]="l.amount" mode="decimal" /></td>
            </tr>
          </ng-template>
        </p-table>
        <div class="actions">
          <p-button label="Ajouter une ligne" icon="pi pi-plus" [text]="true" (onClick)="addLine()" />
          <span class="total">Total HT : {{ total() | number:'1.0-0' }}</span>
          <p-button label="Créer la facture" (onClick)="createInvoice()" [loading]="busy()" [disabled]="!clientId" />
        </div>
      </p-card>

      <p-card header="Factures de vente">
        <p-table [value]="invoices()" dataKey="id">
          <ng-template pTemplate="header">
            <tr><th>N°</th><th>Date</th><th>Client</th><th>Total TTC</th><th>Encaissé</th><th>Statut</th><th></th></tr>
          </ng-template>
          <ng-template pTemplate="body" let-f>
            <tr>
              <td>{{ f.invoiceNumber }}</td><td>{{ f.invoiceDate?.slice(0, 10) }}</td><td>{{ f.client?.name }}</td>
              <td>{{ f.totalTTC | number:'1.0-0' }}</td><td>{{ f.paidAmount | number:'1.0-0' }}</td>
              <td>{{ f.status }}</td>
              <td>
                @if (f.status === 'DRAFT') { <p-button label="Valider" [text]="true" (onClick)="validate(f)" /> }
                @if (f.status === 'VALIDATED') { <p-button label="Encaisser" [text]="true" (onClick)="preparePay(f)" /> }
              </td>
            </tr>
          </ng-template>
        </p-table>
      </p-card>

      @if (payInvoice()) {
        <p-card [header]="'Encaissement — ' + payInvoice()!.invoiceNumber">
          <div class="row">
            <p-datepicker [(ngModel)]="payDate" dateFormat="yy-mm-dd" [showIcon]="true" placeholder="Date paiement" />
            <p-inputNumber [(ngModel)]="payAmount" mode="decimal" placeholder="Montant" />
            <input pInputText [(ngModel)]="payAccount" placeholder="Compte (521/571)" />
          </div>
          <p-button label="Enregistrer l'encaissement" (onClick)="confirmPay()" [loading]="busy()" />
        </p-card>
      }
    }
  `,
  styles: [
    `.grid { display: grid; grid-template-columns: 1fr 2fr; gap: 1rem; align-items: start; margin-bottom: 1rem; }
     .field { margin-bottom: 0.75rem; } .row { display: flex; gap: 0.75rem; margin-bottom: 0.75rem; flex-wrap: wrap; }
     .row input, .row p-inputnumber { width: 220px; } .sel { padding: 0.5rem; }
     .actions { display: flex; gap: 0.75rem; align-items: center; } .total { font-weight: 600; }`,
  ],
})
export class VentesComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly toast = inject(MessageService);
  readonly store = inject(SessionStore);

  readonly clients = signal<ClientDto[]>([]);
  readonly invoices = signal<ClientInvoiceDto[]>([]);
  readonly lines = signal<LineForm[]>([{ accountCode: '', label: '', amount: 0 }]);
  readonly payInvoice = signal<ClientInvoiceDto | null>(null);
  readonly busy = signal(false);

  cliCode = ''; cliName = '';
  clientId = ''; invoiceNumber = ''; invoiceDate: Date | null = null;
  payDate: Date | null = null; payAmount = 0; payAccount = '521';

  ngOnInit() { this.load(); }

  private entityId() { return this.store.entity()!.id; }

  load() {
    if (!this.store.entity()) return;
    this.api.clients(this.entityId()).subscribe((c) => this.clients.set(c));
    this.api.salesInvoices(this.entityId()).subscribe((f) => this.invoices.set(f));
  }

  addLine() { this.lines.update((l) => [...l, { accountCode: '', label: '', amount: 0 }]); }

  total() { return this.lines().reduce((s, l) => s + (l.amount || 0), 0); }

  createClient() {
    this.busy.set(true);
    this.api.createClient({ entityId: this.entityId(), code: this.cliCode, name: this.cliName }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Client créé' }); this.cliCode = ''; this.cliName = ''; this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  createInvoice() {
    this.busy.set(true);
    this.api.createSalesInvoice({
      entityId: this.entityId(), clientId: this.clientId, invoiceNumber: this.invoiceNumber,
      invoiceDate: this.toIso(this.invoiceDate), lines: this.lines(),
    }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Facture créée' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  validate(f: ClientInvoiceDto) {
    this.busy.set(true);
    this.api.validateSalesInvoice(f.id).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Facture validée (écriture passée)' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  preparePay(f: ClientInvoiceDto) {
    this.payInvoice.set(f);
    this.payAmount = f.totalTTC - f.paidAmount;
    this.payDate = new Date();
  }

  confirmPay() {
    const f = this.payInvoice();
    if (!f) return;
    this.busy.set(true);
    this.api.paySalesInvoice(f.id, { paymentDate: this.toIso(this.payDate), amount: this.payAmount, paymentAccountCode: this.payAccount }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Encaissement enregistré' }); this.payInvoice.set(null); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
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
