import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { AuthService } from '../../core/auth.service';
import { SessionStore } from '../../core/session.store';

interface NavLink {
  path: string;
  label: string;
}

interface NavSection {
  label: string;
  links: NavLink[];
}

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ButtonModule],
  template: `
    <div class="layout">
      <aside>
        <div class="brand">
          <div class="brand-mark">S</div>
          <div>
            <div class="brand-name">SYCEBNL-ERP</div>
            <div class="brand-sub">Comptabilité OHADA · EBNL</div>
          </div>
        </div>

        <nav>
          @for (section of nav; track section.label) {
            <div class="section-label">{{ section.label }}</div>
            @for (link of section.links; track link.path) {
              <a [routerLink]="link.path" routerLinkActive="active">{{ link.label }}</a>
            }
          }
        </nav>

        <div class="sidebar-footer">
          <span class="user">{{ session.entityName() || 'Aucune entité' }}@if (session.fiscalYearCode()) {<b> · {{ session.fiscalYearCode() }}</b>}</span>
          <p-button
            label="Déconnexion"
            icon="pi pi-sign-out"
            severity="contrast"
            [text]="true"
            size="small"
            (onClick)="logout()"
          />
        </div>
      </aside>
      <main><router-outlet /></main>
    </div>
  `,
  styles: [
    `
      .layout { display: flex; min-height: 100vh; }

      aside {
        width: var(--app-sidebar-width);
        position: sticky;
        top: 0;
        height: 100vh;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        padding: 1.25rem 0.875rem 1rem;
        background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
        color: #cbd5e1;
        flex-shrink: 0;
      }

      .brand {
        display: flex;
        align-items: center;
        gap: 0.7rem;
        padding: 0.25rem 0.5rem 1.25rem;
        border-bottom: 1px solid rgba(148, 163, 184, 0.18);
        margin-bottom: 1rem;
      }

      .brand-mark {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 1.1rem;
        color: #0f172a;
        background: linear-gradient(135deg, #fbbf24, #d4a017);
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
        flex-shrink: 0;
      }

      .brand-name {
        font-weight: 700;
        font-size: 1rem;
        color: #f8fafc;
        letter-spacing: 0.02em;
      }

      .brand-sub {
        font-size: 0.7rem;
        color: #94a3b8;
        letter-spacing: 0.04em;
      }

      nav {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .section-label {
        font-size: 0.66rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.09em;
        color: #64748b;
        margin: 0.9rem 0.5rem 0.3rem;
      }

      .section-label:first-child {
        margin-top: 0;
      }

      aside a {
        display: block;
        padding: 0.55rem 0.75rem;
        border-radius: 8px;
        text-decoration: none;
        color: #cbd5e1;
        font-size: 0.92rem;
        border-left: 3px solid transparent;
        transition: background 0.15s, color 0.15s;
      }

      aside a:hover {
        background: rgba(148, 163, 184, 0.12);
        color: #f8fafc;
      }

      aside a.active {
        background: rgba(59, 130, 246, 0.16);
        border-left-color: #60a5fa;
        color: #ffffff;
        font-weight: 600;
      }

      .sidebar-footer {
        border-top: 1px solid rgba(148, 163, 184, 0.18);
        padding-top: 0.75rem;
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
        margin-top: 1rem;
      }

      .user {
        font-size: 0.8rem;
        color: #94a3b8;
        padding: 0 0.5rem;
      }

      main {
        flex: 1;
        min-width: 0;
        padding: 1.75rem 2rem;
      }
    `,
  ],
})
export class ShellComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly session = inject(SessionStore);

  readonly nav: NavSection[] = [
    {
      label: 'Pilotage',
      links: [{ path: '/dashboard', label: 'Tableau de bord' }],
    },
    {
      label: 'Organisation',
      links: [
        { path: '/entities', label: 'Entités EBNL' },
        { path: '/fiscal-years', label: 'Exercices' },
      ],
    },
    {
      label: 'Comptabilité',
      links: [
        { path: '/entries', label: 'Saisie & Journaux' },
        { path: '/immobilisations', label: 'Immobilisations' },
      ],
    },
    {
      label: 'Modules métier',
      links: [
        { path: '/achats', label: 'Achats & Fournisseurs' },
        { path: '/ventes', label: 'Ventes & Clients' },
        { path: '/stocks', label: 'Stocks & Dons' },
        { path: '/paie', label: 'Paie & RH' },
        { path: '/membres', label: 'Membres & Cotisations' },
      ],
    },
    {
      label: 'Relations externes',
      links: [
        { path: '/projets', label: 'Projets & Bailleurs' },
        { path: '/registre', label: 'Registre des entités' },
      ],
    },
    {
      label: 'Rapports & Clôture',
      links: [
        { path: '/annexes', label: 'Annexes' },
        { path: '/rapport-bailleur', label: 'Rapport bailleur' },
        { path: '/reports', label: 'États financiers' },
        { path: '/closing', label: 'Clôture' },
      ],
    },
  ];

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
