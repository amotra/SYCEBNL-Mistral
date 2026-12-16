import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ApiService, MemberContributionDto, MemberDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

@Component({
  selector: 'app-membres',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, CardModule, InputTextModule, InputNumberModule, TableModule, ToastModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Membres & cotisations</h2>
    @if (!store.entity()) {
      <p-card><p>Sélectionnez d'abord une entité.</p></p-card>
    } @else {
      <div class="grid">
        <p-card header="Nouveau membre">
          <div class="field"><input pInputText [(ngModel)]="mCode" placeholder="N° adhérent (ex. M-001)" /></div>
          <div class="field"><input pInputText [(ngModel)]="mFirst" placeholder="Prénom" /></div>
          <div class="field"><input pInputText [(ngModel)]="mLast" placeholder="Nom" /></div>
          <div class="field"><input pInputText [(ngModel)]="mEmail" placeholder="E-mail (optionnel)" /></div>
          <div class="field">
            <select [(ngModel)]="mCategory" class="sel">
              <option value="MEMBRE">Membre</option><option value="BUREAU">Bureau</option><option value="HONNEUR">Membre d'honneur</option>
            </select>
          </div>
          <p-button label="Adhérer" (onClick)="createMember()" [loading]="busy()" />
        </p-card>
        <p-card header="Membres">
          <p-table [value]="members()" dataKey="id">
            <ng-template pTemplate="header"><tr><th>N°</th><th>Nom</th><th>Catégorie</th><th>E-mail</th></tr></ng-template>
            <ng-template pTemplate="body" let-m>
              <tr><td>{{ m.code }}</td><td>{{ m.firstName }} {{ m.lastName }}</td><td>{{ m.category }}</td><td>{{ m.email }}</td></tr>
            </ng-template>
          </p-table>
        </p-card>
      </div>

      <p-card header="Encaissement de cotisation">
        <div class="row">
          <select [(ngModel)]="cMember" class="sel">
            <option value="">— Membre —</option>
            @for (m of members(); track m.id) { <option [value]="m.id">{{ m.code }} — {{ m.firstName }} {{ m.lastName }}</option> }
          </select>
          <input pInputText [(ngModel)]="cLabel" placeholder="Libellé (ex. Cotisation annuelle 2025)" />
          <p-inputNumber [(ngModel)]="cAmount" placeholder="Montant" mode="decimal" />
          <input pInputText [(ngModel)]="cReceipt" placeholder="N° reçu (optionnel)" />
          <input pInputText [(ngModel)]="cAccount" placeholder="Compte de trésorerie (571)" />
        </div>
        <p-button label="Encaisser (écriture comptable passée)" (onClick)="createContribution()" [loading]="busy()" [disabled]="!cMember" />
      </p-card>

      <p-card header="Cotisations encaissées">
        <p-table [value]="contributions()" dataKey="id">
          <ng-template pTemplate="header"><tr><th>Membre</th><th>Libellé</th><th>Montant</th><th>N° reçu</th><th>Date</th></tr></ng-template>
          <ng-template pTemplate="body" let-c>
            <tr>
              <td>{{ c.member?.code }} — {{ c.member?.firstName }} {{ c.member?.lastName }}</td>
              <td>{{ c.label }}</td><td>{{ c.amount | number:'1.0-0' }}</td><td>{{ c.receiptNumber }}</td>
              <td>{{ c.receivedAt?.slice(0, 10) }}</td>
            </tr>
          </ng-template>
        </p-table>
      </p-card>

      <p-card header="Rapport des cotisations">
        <p-button label="Actualiser" [text]="true" icon="pi pi-refresh" (onClick)="loadReport()" />
        <pre>{{ reportJson() }}</pre>
      </p-card>
    }
  `,
  styles: [
    `.grid { display: grid; grid-template-columns: 1fr 2fr; gap: 1rem; align-items: start; margin-bottom: 1rem; }
     .field { margin-bottom: 0.75rem; } .row { display: flex; gap: 0.75rem; margin-bottom: 0.75rem; flex-wrap: wrap; align-items: center; }
     .sel { padding: 0.5rem; } pre { white-space: pre-wrap; }`,
  ],
})
export class MembresComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly toast = inject(MessageService);
  readonly store = inject(SessionStore);

  readonly members = signal<MemberDto[]>([]);
  readonly contributions = signal<MemberContributionDto[]>([]);
  readonly busy = signal(false);
  readonly reportJson = signal('');

  mCode = ''; mFirst = ''; mLast = ''; mEmail = ''; mCategory = 'MEMBRE';
  cMember = ''; cLabel = ''; cAmount = 0; cReceipt = ''; cAccount = '571';

  ngOnInit() { this.load(); }

  private entityId() { return this.store.entity()!.id; }

  load() {
    if (!this.store.entity()) return;
    this.api.members(this.entityId()).subscribe((m) => this.members.set(m));
    this.api.contributions(this.entityId()).subscribe((c) => this.contributions.set(c));
  }

  createMember() {
    this.busy.set(true);
    this.api.createMember({
      entityId: this.entityId(), code: this.mCode, firstName: this.mFirst, lastName: this.mLast,
      email: this.mEmail || undefined, category: this.mCategory,
    }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Membre enregistré' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  createContribution() {
    this.busy.set(true);
    this.api.createContribution({
      entityId: this.entityId(), memberId: this.cMember, label: this.cLabel, amount: this.cAmount,
      receiptNumber: this.cReceipt || undefined, paymentAccountCode: this.cAccount,
    }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Cotisation encaissée' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  loadReport() {
    const fy = this.store.fiscalYearId();
    this.api.contributionsReport(this.entityId(), fy || undefined).subscribe((r) => this.reportJson.set(JSON.stringify(r, null, 2)));
  }

  private err(e: unknown): string {
    const anyE = e as { error?: { message?: string | string[] } };
    const m = anyE?.error?.message;
    return Array.isArray(m) ? m.join(', ') : m ?? 'Erreur inconnue';
  }
}
