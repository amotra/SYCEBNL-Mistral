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
import { ApiService, StockItemDto, StockMovementDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

@Component({
  selector: 'app-stocks',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, CardModule, InputTextModule, InputNumberModule, TableModule, ToastModule, DatePickerModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Stocks & dons en nature</h2>
    @if (!store.entity()) {
      <p-card><p>Sélectionnez d'abord une entité.</p></p-card>
    } @else {
      <div class="grid">
        <p-card header="Nouvel article">
          <div class="field"><input pInputText [(ngModel)]="itCode" placeholder="Code (ex. ART-001)" /></div>
          <div class="field"><input pInputText [(ngModel)]="itLabel" placeholder="Libellé" /></div>
          <div class="field"><input pInputText [(ngModel)]="itAccount" placeholder="Compte de stock (ex. 31/33)" /></div>
          <div class="field"><input pInputText [(ngModel)]="itUnit" placeholder="Unité (U, KG...)" /></div>
          <p-button label="Ajouter" (onClick)="createItem()" [loading]="busy()" />
        </p-card>
        <p-card header="Articles en stock">
          <p-table [value]="items()" dataKey="id">
            <ng-template pTemplate="header"><tr><th>Code</th><th>Libellé</th><th>Compte</th><th>Quantité</th><th>CMUP</th><th>Valeur</th></tr></ng-template>
            <ng-template pTemplate="body" let-i>
              <tr>
                <td>{{ i.code }}</td><td>{{ i.label }}</td><td>{{ i.stockAccountCode }}</td>
                <td>{{ i.quantity | number:'1.0-2' }} {{ i.unit }}</td>
                <td>{{ i.unitCost | number:'1.0-0' }}</td>
                <td>{{ i.quantity * i.unitCost | number:'1.0-0' }}</td>
              </tr>
            </ng-template>
          </p-table>
        </p-card>
      </div>

      <div class="grid2">
        <p-card header="Entrée en stock (achat ou don)">
          <div class="field">
            <select [(ngModel)]="inItemId" class="sel">
              <option value="">— Article —</option>
              @for (i of items(); track i.id) { <option [value]="i.id">{{ i.code }} — {{ i.label }}</option> }
            </select>
          </div>
          <div class="field">
            <select [(ngModel)]="inReason" class="sel">
              <option value="ACHAT">Achat</option>
              <option value="DON">Don en nature</option>
            </select>
          </div>
          <div class="field"><p-inputNumber [(ngModel)]="inQty" placeholder="Quantité" mode="decimal" /></div>
          <div class="field"><p-inputNumber [(ngModel)]="inCost" placeholder="Coût unitaire (valorisation vénale si don)" mode="decimal" /></div>
          <div class="field"><p-datepicker [(ngModel)]="inDate" dateFormat="dd/mm/yy" [showIcon]="true" placeholder="Date" /></div>
          <p-button label="Enregistrer l'entrée" (onClick)="doIn()" [loading]="busy()" [disabled]="!inItemId" />
        </p-card>
        <p-card header="Sortie de stock">
          <div class="field">
            <select [(ngModel)]="outItemId" class="sel">
              <option value="">— Article —</option>
              @for (i of items(); track i.id) { <option [value]="i.id">{{ i.code }} — {{ i.label }}</option> }
            </select>
          </div>
          <div class="field">
            <select [(ngModel)]="outReason" class="sel">
              <option value="DISTRIBUTION">Distribution</option>
              <option value="CONSOMMATION">Consommation</option>
            </select>
          </div>
          <div class="field"><p-inputNumber [(ngModel)]="outQty" placeholder="Quantité" mode="decimal" /></div>
          <div class="field"><p-datepicker [(ngModel)]="outDate" dateFormat="dd/mm/yy" [showIcon]="true" placeholder="Date" /></div>
          <p-button label="Enregistrer la sortie" severity="warn" (onClick)="doOut()" [loading]="busy()" [disabled]="!outItemId" />
        </p-card>
      </div>

      <p-card header="État du stock (rapprochement comptable)">
        <p-button label="Actualiser" [text]="true" icon="pi pi-refresh" (onClick)="loadReport()" />
        <pre>{{ reportJson() }}</pre>
      </p-card>

      <p-card header="Mouvements">
        <p-table [value]="movements()" dataKey="id">
          <ng-template pTemplate="header">
            <tr><th>Date</th><th>Article</th><th>Type</th><th>Motif</th><th>Qté</th><th>Coût unit.</th><th>Valeur</th><th>Tiers</th></tr>
          </ng-template>
          <ng-template pTemplate="body" let-m>
            <tr>
              <td>{{ m.movementDate?.slice(0, 10) }}</td><td>{{ m.item?.code }} — {{ m.item?.label }}</td>
              <td>{{ m.type }}</td><td>{{ m.reason }}</td>
              <td>{{ m.quantity | number:'1.0-2' }}</td><td>{{ m.unitCost | number:'1.0-0' }}</td>
              <td>{{ m.totalValue | number:'1.0-0' }}</td><td>{{ m.counterparty }}</td>
            </tr>
          </ng-template>
        </p-table>
      </p-card>
    }
  `,
  styles: [
    `.grid { display: grid; grid-template-columns: 1fr 2fr; gap: 1rem; align-items: start; margin-bottom: 1rem; }
     .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; }
     .field { margin-bottom: 0.75rem; } .field input, .field p-inputnumber { width: 100%; }
     .sel { padding: 0.5rem; width: 100%; } pre { white-space: pre-wrap; }`,
  ],
})
export class StocksComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly toast = inject(MessageService);
  readonly store = inject(SessionStore);

  readonly items = signal<StockItemDto[]>([]);
  readonly movements = signal<StockMovementDto[]>([]);
  readonly reportJson = signal('');
  readonly busy = signal(false);

  itCode = ''; itLabel = ''; itAccount = ''; itUnit = 'U';
  inItemId = ''; inReason = 'ACHAT'; inQty = 0; inCost = 0; inDate: Date | null = null;
  outItemId = ''; outReason = 'DISTRIBUTION'; outQty = 0; outDate: Date | null = null;

  ngOnInit() { this.load(); }

  private entityId() { return this.store.entity()!.id; }

  load() {
    if (!this.store.entity()) return;
    this.api.stockItems(this.entityId()).subscribe((i) => this.items.set(i));
    this.api.stockMovements(this.entityId()).subscribe((m) => this.movements.set(m));
  }

  createItem() {
    this.busy.set(true);
    this.api.createStockItem({
      entityId: this.entityId(), code: this.itCode, label: this.itLabel,
      stockAccountCode: this.itAccount, unit: this.itUnit,
    }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Article créé' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  doIn() {
    this.busy.set(true);
    this.api.stockIn({
      itemId: this.inItemId, quantity: this.inQty, unitCost: this.inCost,
      movementDate: this.toIso(this.inDate), reason: this.inReason,
    }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Entrée enregistrée (écriture passée)' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  doOut() {
    this.busy.set(true);
    this.api.stockOut({
      itemId: this.outItemId, quantity: this.outQty, movementDate: this.toIso(this.outDate), reason: this.outReason,
    }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Sortie enregistrée (CMUP appliqué)' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  loadReport() {
    const fy = this.store.fiscalYearId();
    this.api.stockReport(this.entityId(), fy || undefined).subscribe((r) => this.reportJson.set(JSON.stringify(r, null, 2)));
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
