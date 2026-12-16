import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service';

export interface RegisterInput {
  tenantName: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(input: RegisterInput) {
    const tenant = await this.prisma.tenant.create({
      data: { name: input.tenantName, slug: this.slugify(input.tenantName) },
    });
    const user = await this.prisma.user.create({
      data: {
        tenantId: tenant.id,
        email: input.email.toLowerCase(),
        passwordHash: this.hash(input.password),
        firstName: input.firstName,
        lastName: input.lastName,
        role: 'ADMIN',
      },
    });
    return this.issueToken(user.id, tenant.id, user.role, user.email);
  }

  async login(input: LoginInput) {
    const user = await this.prisma.user.findFirst({
      where: { email: input.email.toLowerCase(), isActive: true },
    });
    if (!user || !this.verify(input.password, user.passwordHash)) {
      throw new UnauthorizedException('Identifiants invalides');
    }
    return this.issueToken(user.id, user.tenantId, user.role, user.email);
  }

  private async issueToken(
    sub: string,
    tenantId: string,
    role: string,
    email: string,
  ) {
    const token = await this.jwtService.signAsync({ sub, tenantId, role, email });
    return {
      accessToken: token,
      user: { id: sub, tenantId, role, email },
    };
  }

  private hash(password: string): string {
    const salt = randomBytes(16).toString('hex');
    const derived = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${derived}`;
  }

  private verify(password: string, stored: string): boolean {
    const [salt, key] = stored.split(':');
    const derived = scryptSync(password, salt, 64);
    const expected = Buffer.from(key, 'hex');
    return derived.length === expected.length && timingSafeEqual(derived, expected);
  }

  private slugify(name: string): string {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .concat('-', randomBytes(3).toString('hex'));
  }
}
