import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import jwt, { JwtHeader, JwtPayload } from 'jsonwebtoken';
import jwksClient, { JwksClient } from 'jwks-rsa';
import { AuthenticatedUser, UserRole } from '@smartmart/shared-types';
import { OracleService } from '../database/oracle.service';
import { IS_PUBLIC_KEY } from './decorators';

interface EmployeeAuthRow {
  ID: number;
  KEYCLOAK_SUB: string | null;
  ROLE_CODE: UserRole;
  EMPLOYMENT_STATUS: string;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  private readonly jwks: JwksClient;
  private readonly issuer: string;

  constructor(
    private readonly reflector: Reflector,
    private readonly config: ConfigService,
    private readonly oracle: OracleService,
  ) {
    this.issuer = this.config.getOrThrow<string>('OIDC_ISSUER_URI');
    this.jwks = jwksClient({
      jwksUri: this.config.getOrThrow<string>('OIDC_JWKS_URI'),
      cache: true,
      cacheMaxAge: 600_000,
      rateLimit: true,
    });
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }

    const req = context.switchToHttp().getRequest<Request & { user?: AuthenticatedUser }>();
    const token = this.extractBearerToken(req);
    if (!token) {
      throw new UnauthorizedException('Missing Bearer access token');
    }

    const payload = await this.verifyJwt(token);
    const sub = String(payload.sub ?? '');
    const username = String(payload.preferred_username ?? payload.email ?? sub);
    const realmRoles = ((payload.realm_access as { roles?: string[] } | undefined)?.roles ?? [])
      .filter((r): r is UserRole => Object.values(UserRole).includes(r as UserRole));

    const employees = await this.oracle.query<EmployeeAuthRow>(
      `SELECT id, keycloak_sub, role_code, employment_status
       FROM employees
       WHERE keycloak_sub = :sub OR LOWER(username) = LOWER(:username)`,
      { sub, username },
    );

    if (employees.length === 0) {
      throw new ForbiddenException('Authenticated user is not registered as a SmartMart employee');
    }

    const emp = employees[0];
    if (emp.EMPLOYMENT_STATUS !== 'ACTIVE') {
      throw new ForbiddenException('Employee account is deactivated');
    }

    if (!emp.KEYCLOAK_SUB && sub) {
      await this.oracle.execute(
        `UPDATE employees SET keycloak_sub = :sub, last_login_at = SYSTIMESTAMP WHERE id = :id`,
        { sub, id: emp.ID },
      );
    }

    const effectiveRoles = realmRoles.length > 0 ? realmRoles : [emp.ROLE_CODE];
    req.user = {
      sub,
      username,
      email: typeof payload.email === 'string' ? payload.email : undefined,
      roles: effectiveRoles,
      employeeId: emp.ID,
    };

    return true;
  }

  private extractBearerToken(req: Request): string | null {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return null;
    }
    return header.slice(7).trim();
  }

  private verifyJwt(token: string): Promise<JwtPayload> {
    return new Promise((resolve, reject) => {
      const getKey = (header: JwtHeader, cb: (err: Error | null, key?: string) => void) => {
        if (!header.kid) {
          cb(new UnauthorizedException('JWT missing key identifier (kid)'));
          return;
        }
        this.jwks
          .getSigningKey(header.kid)
          .then((signingKey) => cb(null, signingKey.getPublicKey()))
          .catch((err: Error) => cb(err));
      };

      jwt.verify(
        token,
        getKey,
        { issuer: this.issuer, algorithms: ['RS256'] },
        (err, decoded) => {
          if (err || !decoded || typeof decoded === 'string') {
            reject(new UnauthorizedException('Invalid or expired OIDC token'));
            return;
          }
          resolve(decoded);
        },
      );
    });
  }
}
