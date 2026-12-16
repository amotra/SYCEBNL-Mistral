import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { LoginComponent } from './pages/login/login.component';
import { ShellComponent } from './pages/shell/shell.component';
import { EntitiesComponent } from './pages/entities/entities.component';
import { FiscalYearsComponent } from './pages/fiscal-years/fiscal-years.component';
import { EntriesComponent } from './pages/entries/entries.component';
import { ClosingComponent } from './pages/closing/closing.component';
import { ReportsComponent } from './pages/reports/reports.component';
import { ImmobilisationsComponent } from './pages/immobilisations/immobilisations.component';
import { AchatsComponent } from './pages/achats/achats.component';
import { VentesComponent } from './pages/ventes/ventes.component';
import { StocksComponent } from './pages/stocks/stocks.component';
import { PaieComponent } from './pages/paie/paie.component';
import { ProjetsComponent } from './pages/projets/projets.component';
import { MembresComponent } from './pages/membres/membres.component';
import { RegistreComponent } from './pages/registre/registre.component';
import { AnnexesComponent } from './pages/annexes/annexes.component';
import { RapportBailleurComponent } from './pages/rapport-bailleur/rapport-bailleur.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'entities', component: EntitiesComponent },
      { path: 'fiscal-years', component: FiscalYearsComponent },
      { path: 'entries', component: EntriesComponent },
      { path: 'immobilisations', component: ImmobilisationsComponent },
      { path: 'achats', component: AchatsComponent },
      { path: 'ventes', component: VentesComponent },
      { path: 'stocks', component: StocksComponent },
      { path: 'paie', component: PaieComponent },
      { path: 'projets', component: ProjetsComponent },
      { path: 'membres', component: MembresComponent },
      { path: 'registre', component: RegistreComponent },
      { path: 'annexes', component: AnnexesComponent },
      { path: 'rapport-bailleur', component: RapportBailleurComponent },
      { path: 'closing', component: ClosingComponent },
      { path: 'reports', component: ReportsComponent },
    ],
  },
  { path: '**', redirectTo: '' },
];
