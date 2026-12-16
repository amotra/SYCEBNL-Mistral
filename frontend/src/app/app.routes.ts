import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { LoginComponent } from './pages/login/login.component';
import { ShellComponent } from './pages/shell/shell.component';
import { EntitiesComponent } from './pages/entities/entities.component';
import { FiscalYearsComponent } from './pages/fiscal-years/fiscal-years.component';
import { EntriesComponent } from './pages/entries/entries.component';
import { ClosingComponent } from './pages/closing/closing.component';
import { ReportsComponent } from './pages/reports/reports.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'entities', pathMatch: 'full' },
      { path: 'entities', component: EntitiesComponent },
      { path: 'fiscal-years', component: FiscalYearsComponent },
      { path: 'entries', component: EntriesComponent },
      { path: 'closing', component: ClosingComponent },
      { path: 'reports', component: ReportsComponent },
    ],
  },
  { path: '**', redirectTo: '' },
];
