import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, InputTextModule, ButtonModule, CardModule, DividerModule],
  template: `
    <div class="login-wrap">
      <p-card header="SYCEBNL-ERP">
        <p class="subtitle">Comptabilité des entités à but non lucratif — OHADA</p>
        <div class="field">
          <input pInputText [(ngModel)]="email" placeholder="E-mail" type="email" />
        </div>
        <div class="field">
          <input pInputText [(ngModel)]="password" placeholder="Mot de passe" type="password" />
        </div>
        <p-button label="Se connecter" (onClick)="login()" [loading]="busy()" />
        <p-divider />
        <p-button
          label="Créer une organisation (démo)"
          severity="secondary"
          [text]="true"
          (onClick)="register()"
          [loading]="busy()"
        />
        @if (error()) {
          <div class="error">{{ error() }}</div>
        }
      </p-card>
    </div>
  `,
  styles: [
    `
      .login-wrap { display: flex; justify-content: center; padding-top: 10vh; }
      .field { margin-bottom: 1rem; }
      .field input { width: 100%; }
      .subtitle { color: var(--text-color-secondary); margin-top: 0; }
      .error { color: var(--red-500); margin-top: 0.75rem; }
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
    this.router.navigate(['/entities']);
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
