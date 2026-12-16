import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { AuthService } from '../../core/auth.service';
import { SessionStore } from '../../core/session.store';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ButtonModule],
  template: `
    <div class="layout">
      <aside>
        <h2>SYCEBNL-ERP</h2>
        <a routerLink="/dashboard" routerLinkActive="active">Tableau de bord</a>
        <a routerLink="/entities" routerLinkActive="active">Entités EBNL</a>
        <a routerLink="/fiscal-years" routerLinkActive="active">Exercices</a>
        <a routerLink="/entries" routerLinkActive="active">Saisie & Journaux</a>
        <a routerLink="/immobilisations" routerLinkActive="active">Immobilisations</a>
        <a routerLink="/achats" routerLinkActive="active">Achats & Fournisseurs</a>
        <a routerLink="/ventes" routerLinkActive="active">Ventes & Clients</a>
        <a routerLink="/stocks" routerLinkActive="active">Stocks & Dons</a>
        <a routerLink="/paie" routerLinkActive="active">Paie & RH</a>
        <a routerLink="/projets" routerLinkActive="active">Projets & Bailleurs</a>
        <a routerLink="/membres" routerLinkActive="active">Membres & Cotisations</a>
        <a routerLink="/registre" routerLinkActive="active">Registre des entités</a>
        <a routerLink="/annexes" routerLinkActive="active">Annexes</a>
        <a routerLink="/rapport-bailleur" routerLinkActive="active">Rapport bailleur</a>
        <a routerLink="/closing" routerLinkActive="active">Clôture</a>
        <a routerLink="/reports" routerLinkActive="active">États financiers</a>
        <div class="spacer"></div>
        <span class="user">{{ session.entityName() || 'Aucune entité' }}</span>
        <p-button label="Déconnexion" severity="danger" [text]="true" (onClick)="logout()" />
      </aside>
      <main><router-outlet /></main>
    </div>
  `,
  styles: [
    `
      .layout { display: flex; min-height: 100vh; }
      aside { width: 240px; padding: 1rem; display: flex; flex-direction: column; gap: 0.25rem; border-right: 1px solid var(--surface-border); }
      aside h2 { font-size: 1.1rem; margin: 0 0 1rem; }
      aside a { padding: 0.6rem 0.75rem; border-radius: 6px; text-decoration: none; color: var(--text-color); }
      aside a.active, aside a:hover { background: var(--surface-hover); }
      .spacer { flex: 1; }
      .user { font-size: 0.85rem; color: var(--text-color-secondary); margin-bottom: 0.5rem; }
      main { flex: 1; padding: 1.5rem; }
    `,
  ],
})
export class ShellComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly session = inject(SessionStore);

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
