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
import { ApiService, EmployeeDto, PayrollPeriodDto, PayslipDto } from '../../core/api.service';
import { SessionStore } from '../../core/session.store';

@Component({
  selector: 'app-paie',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, CardModule, InputTextModule, InputNumberModule, TableModule, ToastModule],
  providers: [MessageService],
  template: `
    <p-toast />
    <h2>Paie & ressources humaines</h2>
    @if (!store.entity()) {
      <p-card><p>Sélectionnez d'abord une entité.</p></p-card>
    } @else {
      <div class="grid">
        <p-card header="Nouvel employé">
          <div class="field"><input pInputText [(ngModel)]="empCode" placeholder="Matricule (ex. EMP-001)" /></div>
          <div class="field"><input pInputText [(ngModel)]="empFirst" placeholder="Prénom" /></div>
          <div class="field"><input pInputText [(ngModel)]="empLast" placeholder="Nom" /></div>
          <div class="field"><input pInputText [(ngModel)]="empPosition" placeholder="Poste" /></div>
          <div class="field"><p-inputNumber [(ngModel)]="empSalary" placeholder="Salaire brut mensuel" mode="decimal" /></div>
          <p-button label="Ajouter" (onClick)="createEmployee()" [loading]="busy()" />
        </p-card>
        <p-card header="Employés">
          <p-table [value]="employees()" dataKey="id">
            <ng-template pTemplate="header"><tr><th>Matricule</th><th>Nom</th><th>Poste</th><th>Brut mensuel</th></tr></ng-template>
            <ng-template pTemplate="body" let-e>
              <tr><td>{{ e.code }}</td><td>{{ e.firstName }} {{ e.lastName }}</td><td>{{ e.position }}</td><td>{{ e.grossMonthlySalary | number:'1.0-0' }}</td></tr>
            </ng-template>
          </p-table>
        </p-card>
      </div>

      <p-card header="Périodes de paie">
        <div class="row">
          <input pInputText [(ngModel)]="perCode" placeholder="Code (ex. 2025-03)" />
          <p-inputNumber [(ngModel)]="perYear" placeholder="Année" mode="decimal" />
          <p-inputNumber [(ngModel)]="perMonth" placeholder="Mois" mode="decimal" />
          <p-button label="Créer la période" (onClick)="createPeriod()" [loading]="busy()" />
        </div>
        <p-table [value]="periods()" dataKey="id" selectionMode="single" (selectionChange)="selectPeriod($any($event))">
          <ng-template pTemplate="header"><tr><th>Code</th><th>Statut</th><th></th></tr></ng-template>
          <ng-template pTemplate="body" let-p>
            <tr [pSelectableRow]="true">
              <td>{{ p.code }}</td><td>{{ p.status }}</td>
              <td>
                @if (p.status === 'DRAFT') { <p-button label="Valider" [text]="true" (onClick)="validatePeriod(p)" /> }
                @if (p.status === 'VALIDATED') { <p-button label="Payer salaires" [text]="true" (onClick)="paySalaries(p)" /> <p-button label="Payer CNSS/ITS" [text]="true" (onClick)="paySocial(p)" /> }
              </td>
            </tr>
          </ng-template>
        </p-table>
      </p-card>

      @if (selectedPeriod()) {
        <p-card [header]="'Bulletins — ' + selectedPeriod()!.code">
          <div class="row">
            <select [(ngModel)]="psEmployee" class="sel">
              <option value="">— Employé —</option>
              @for (e of employees(); track e.id) { <option [value]="e.id">{{ e.code }} — {{ e.firstName }} {{ e.lastName }}</option> }
            </select>
            <p-inputNumber [(ngModel)]="psIts" placeholder="ITS (précompte)" mode="decimal" />
            <p-button label="Ajouter le bulletin" (onClick)="addPayslip()" [loading]="busy()" [disabled]="!psEmployee" />
          </div>
          <p-table [value]="payslips()" dataKey="id">
            <ng-template pTemplate="header">
              <tr><th>Matricule</th><th>Employé</th><th>Brut</th><th>CNSS sal.</th><th>CNSS patr.</th><th>ITS</th><th>Net</th></tr>
            </ng-template>
            <ng-template pTemplate="body" let-s>
              <tr>
                <td>{{ s.employee?.code }}</td><td>{{ s.employee?.firstName }} {{ s.employee?.lastName }}</td>
                <td>{{ s.grossSalary | number:'1.0-0' }}</td><td>{{ s.cnssEmployee | number:'1.0-0' }}</td>
                <td>{{ s.cnssEmployer | number:'1.0-0' }}</td><td>{{ s.its | number:'1.0-0' }}</td>
                <td><b>{{ s.netSalary | number:'1.0-0' }}</b></td>
              </tr>
            </ng-template>
          </p-table>
          <p-button label="Rapport de période" [text]="true" icon="pi pi-file" (onClick)="periodReport()" />
          <pre>{{ reportJson() }}</pre>
        </p-card>
      }

      <p-card header="Rapport RH analytique — masse salariale par projet / bailleur">
        <p-button label="Actualiser" [text]="true" icon="pi pi-refresh" (onClick)="analyticReport()" />
        <pre>{{ analyticJson() }}</pre>
      </p-card>
    }
  `,
  styles: [
    `.grid { display: grid; grid-template-columns: 1fr 2fr; gap: 1rem; align-items: start; margin-bottom: 1rem; }
     .field { margin-bottom: 0.75rem; } .row { display: flex; gap: 0.75rem; margin-bottom: 0.75rem; flex-wrap: wrap; align-items: center; }
     .sel { padding: 0.5rem; } pre { white-space: pre-wrap; }`,
  ],
})
export class PaieComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly toast = inject(MessageService);
  readonly store = inject(SessionStore);

  readonly employees = signal<EmployeeDto[]>([]);
  readonly periods = signal<PayrollPeriodDto[]>([]);
  readonly payslips = signal<PayslipDto[]>([]);
  readonly selectedPeriod = signal<PayrollPeriodDto | null>(null);
  readonly busy = signal(false);
  readonly reportJson = signal('');
  readonly analyticJson = signal('');

  empCode = ''; empFirst = ''; empLast = ''; empPosition = ''; empSalary = 0;
  perCode = ''; perYear = new Date().getFullYear(); perMonth = new Date().getMonth() + 1;
  psEmployee = ''; psIts = 0;

  ngOnInit() { this.load(); }

  private entityId() { return this.store.entity()!.id; }

  load() {
    if (!this.store.entity()) return;
    this.api.employees(this.entityId()).subscribe((e) => this.employees.set(e));
    this.api.payrollPeriods(this.entityId()).subscribe((p) => this.periods.set(p));
  }

  createEmployee() {
    this.busy.set(true);
    this.api.createEmployee({
      entityId: this.entityId(), code: this.empCode, firstName: this.empFirst,
      lastName: this.empLast, position: this.empPosition || undefined,
      grossMonthlySalary: this.empSalary,
    }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Employé créé' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  createPeriod() {
    this.busy.set(true);
    this.api.createPayrollPeriod({ entityId: this.entityId(), code: this.perCode, year: this.perYear, month: this.perMonth }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Période créée' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  selectPeriod(p: PayrollPeriodDto | null) {
    this.selectedPeriod.set(p);
    this.reportJson.set('');
    if (p) this.api.payslips(p.id).subscribe((s) => this.payslips.set(s));
  }

  addPayslip() {
    const p = this.selectedPeriod();
    if (!p) return;
    this.busy.set(true);
    this.api.addPayslip(p.id, { employeeId: this.psEmployee, itsAmount: this.psIts || 0 }).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Bulletin ajouté' }); this.busy.set(false); this.selectPeriod(p); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  validatePeriod(p: PayrollPeriodDto) {
    this.busy.set(true);
    this.api.validatePayrollPeriod(p.id).subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Période validée (écritures par projet/bailleur)' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  paySalaries(p: PayrollPeriodDto) {
    this.busy.set(true);
    this.api.paySalaries(p.id, '521').subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'Salaires payés' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  paySocial(p: PayrollPeriodDto) {
    this.busy.set(true);
    this.api.paySocialCharges(p.id, '521').subscribe({
      next: () => { this.toast.add({ severity: 'success', summary: 'CNSS/ITS réglés' }); this.busy.set(false); this.load(); },
      error: (e: unknown) => { this.toast.add({ severity: 'error', summary: 'Erreur', detail: this.err(e) }); this.busy.set(false); },
    });
  }

  periodReport() {
    const p = this.selectedPeriod();
    if (!p) return;
    this.api.payrollPeriodReport(p.id).subscribe((r) => this.reportJson.set(JSON.stringify(r, null, 2)));
  }

  analyticReport() {
    const fy = this.store.fiscalYearId();
    this.api.payrollAnalyticReport(this.entityId(), fy || undefined).subscribe((r) => this.analyticJson.set(JSON.stringify(r, null, 2)));
  }

  private err(e: unknown): string {
    const anyE = e as { error?: { message?: string | string[] } };
    const m = anyE?.error?.message;
    return Array.isArray(m) ? m.join(', ') : m ?? 'Erreur inconnue';
  }
}
