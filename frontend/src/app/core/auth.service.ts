import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';

export interface SessionUser {
  id: string;
  tenantId: string;
  role: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly TOKEN_KEY = 'sycebnl.token';
  private readonly USER_KEY = 'sycebnl.user';

  readonly user$ = new BehaviorSubject<SessionUser | null>(this.readUser());

  login(email: string, password: string) {
    return this.http
      .post<{ accessToken: string; user: SessionUser }>('/api/auth/login', {
        email,
        password,
      })
      .pipe(
        tap((res) => {
          localStorage.setItem(this.TOKEN_KEY, res.accessToken);
          localStorage.setItem(this.USER_KEY, JSON.stringify(res.user));
          this.user$.next(res.user);
        }),
      );
  }

  register(input: {
    tenantName: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) {
    return this.http
      .post<{ accessToken: string; user: SessionUser }>('/api/auth/register', input)
      .pipe(
        tap((res) => {
          localStorage.setItem(this.TOKEN_KEY, res.accessToken);
          localStorage.setItem(this.USER_KEY, JSON.stringify(res.user));
          this.user$.next(res.user);
        }),
      );
  }

  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.user$.next(null);
  }

  get token(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private readUser(): SessionUser | null {
    const raw = localStorage.getItem(this.USER_KEY);
    return raw ? (JSON.parse(raw) as SessionUser) : null;
  }
}
