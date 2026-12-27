import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';

import { IEnvironment } from '../configration/environment.interface';
import { UnauthorizedException } from '../error-handing/custom-exceptions/unauthorized-exception';
import { JwtPayload } from './jwt-payload.interface';

@Injectable()
export class SecurityJwtService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService<IEnvironment>,
  ) {}

  generateToken(payload: JwtPayload, expiresIn = '30d'): string {
    return this.jwtService.sign(payload, {
      secret: this.configService.getOrThrow('jwt_secret'),
      expiresIn: this.configService.getOrThrow('expires_in'),
    });
  }
  verifyToken(token: string) {
    try {
      return this.jwtService.verify(token, {
        secret: this.configService.getOrThrow('jwt_secret'),
      });
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'TokenExpiredError') {
        throw new UnauthorizedException('Token has expired');
      }
      throw new UnauthorizedException('Invalid token or credentials');
    }
  }
}
