import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, InputTextModule, ButtonModule],
  template: `
    <div class="split">
      <div class="panel">
        <div class="brand">
          <div class="brand-mark">S</div>
          <div>
            <div class="brand-name">SYCEBNL-ERP</div>
            <div class="brand-sub">Comptabilité OHADA · Entités à but non lucratif</div>
          </div>
        </div>
        <div class="tagline">De la saisie comptable à la clôture des comptes annuels.</div>
        <ul class="features">
          <li>Plan de comptes SYCEBNL officiel (949 comptes, classes 1 à 9)</li>
          <li>Multi-entités, multi-exercices et multi-tenant</li>
          <li>Projets, bailleurs, dons et rapports dédiés</li>
          <li>États financiers normal et SMT avec annexes</li>
        </ul>
        <div class="panel-footer">Acte uniforme SYCEBNL — JO OHADA 22/02/2023</div>
      </div>

      <div class="form-side">
        <div class="card">
          <h1 class="card-title">Connexion</h1>
          <div class="field">
            <label for="email">E-mail</label>
            <input pInputText id="email" [(ngModel)]="email" placeholder="vous@organisation.org" type="email" autocomplete="email" />
          </div>
          <div class="field">
            <label for="password">Mot de passe</label>
            <input pInputText id="password" [(ngModel)]="password" placeholder="••••••••" type="password" autocomplete="current-password" />
          </div>
          <p-button label="Se connecter" icon="pi pi-sign-in" styleClass="login-btn" (onClick)="login()" [loading]="busy()" />
          <div class="divider"><span>première utilisation</span></div>
          <p-button
            label="Créer une organisation (démo)"
            icon="pi pi-plus"
            severity="secondary"
            [outlined]="true"
            (onClick)="register()"
            [loading]="busy()"
          />
          @if (error()) {
            <div class="error">{{ error() }}</div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .split {
        display: flex;
        min-height: 100vh;
      }

      .panel {
        flex: 1.1;
        display: flex;
        flex-direction: column;
        padding: 3rem 3.5rem;
        background: linear-gradient(160deg, #0f172a 0%, #1e3a8a 100%);
        color: #e2e8f0;
      }

      .brand {
        display: flex;
        align-items: center;
        gap: 0.8rem;
      }

      .brand-mark {
        width: 46px;
        height: 46px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 1.3rem;
        color: #0f172a;
        background: linear-gradient(135deg, #fbbf24, #d4a017);
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);
      }

      .brand-name {
        font-weight: 700;
        font-size: 1.2rem;
        color: #f8fafc;
        letter-spacing: 0.02em;
      }

      .brand-sub {
        font-size: 0.78rem;
        color: #94a3b8;
      }

      .tagline {
        margin-top: 4rem;
        font-size: 1.5rem;
        font-weight: 600;
        line-height: 1.35;
        color: #f8fafc;
        max-width: 26rem;
      }

      .features {
        margin: 1.5rem 0 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
        max-width: 26rem;
      }

      .features li {
        padding-left: 1.4rem;
        position: relative;
        color: #cbd5e1;
        font-size: 0.95rem;
      }

      .features li::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0.45rem;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #d4a017;
      }

      .panel-footer {
        margin-top: auto;
        font-size: 0.75rem;
        color: #64748b;
        letter-spacing: 0.03em;
      }

      .form-side {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem;
        background: #f1f5f9;
      }

      .card {
        width: 100%;
        max-width: 24rem;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 1.75rem;
        box-shadow: 0 4px 16px rgba(15, 23, 42, 0.08);
      }

      .card-title {
        font-size: 1.15rem;
        font-weight: 700;
        color: #0f172a;
        margin: 0 0 1.25rem;
      }

      .field {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        margin-bottom: 1rem;
      }

      .field label {
        font-size: 0.82rem;
        font-weight: 600;
        color: #334155;
      }

      .login-btn {
        width: 100%;
      }

      .divider {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        margin: 1.25rem 0;
        color: #94a3b8;
        font-size: 0.7rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }

      .divider::before,
      .divider::after {
        content: '';
        flex: 1;
        height: 1px;
        background: #e2e8f0;
      }

      .error {
        margin-top: 0.9rem;
        padding: 0.6rem 0.8rem;
        border-radius: 8px;
        background: #fef2f2;
        border: 1px solid #fecaca;
        color: #b91c1c;
        font-size: 0.85rem;
      }

      @media (max-width: 900px) {
        .panel {
          display: none;
        }
      }
    `,
  ],
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  email = '';
  password = '';
  readonly busy = signal(false);
  readonly error = signal('');

  private go() {
    this.router.navigate(['/dashboard']);
  }

  login() {
    this.error.set('');
    this.busy.set(true);
    this.auth.login(this.email, this.password).subscribe({ next: () => this.go(), error: (e) => { this.busy.set(false); this.error.set(e?.error?.message ?? 'Connexion impossible'); } });
  }

  register() {
    this.error.set('');
    this.busy.set(true);
    this.auth.register({
      tenantName: this.email ? 'Organisation ' + this.email : 'Organisation Démo',
      email: this.email || 'demo@sycebnl.org',
      password: this.password || 'Passw0rd!23',
      firstName: 'Comptable',
      lastName: 'Démo',
    }).subscribe({ next: () => this.go(), error: (e) => { this.busy.set(false); this.error.set(e?.error?.message ?? 'Inscription impossible'); } });
  }
}
