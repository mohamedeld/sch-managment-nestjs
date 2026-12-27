import {
  CanActivate,
  ExecutionContext,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { SecurityJwtService } from '../security/security.service';
import { PrismaService } from 'src/db/prisma.service';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { UserRole } from '../../../generated/prisma/enums';
import { UnauthorizedException } from '../error-handing/custom-exceptions/unauthorized-exception';
import { ForbiddenException } from '../error-handing/custom-exceptions/forbidden-exception';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: SecurityJwtService,
    private readonly prisma: PrismaService,
    private readonly reflector: Reflector,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRole = this.reflector.getAllAndOverride<UserRole>('role', [
      context.getHandler(),
      context.getClass(),
    ]);
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader || !authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Authentication token missing');
    }
    const token = authHeader.split(' ')[1];
    const payload = this.jwtService.verifyToken(token);

    if (!payload || !payload?.sub) {
      throw new UnauthorizedException('Invalid or expired token');
    }
    const user = await this.prisma.user.findUnique({
      where: { email: payload?.sub },
      include: { classroom: true, results: true },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid token');
    }
    if (!user?.isActive) {
      throw new ForbiddenException('Account is deactivated');
    }
    if (requiredRole && user?.role !== requiredRole) {
      throw new ForbiddenException('You do not have permission to access');
    }
    request.user = user;
    return true;
  }
}

export const Roles = (role: UserRole) => SetMetadata('role', role);
