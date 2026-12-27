import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { SecurityJwtService } from 'src/common/security/security.service';
import { PrismaService } from 'src/db/prisma.service';
import { LoginRequest, LoginResponse, UserRegister } from './dto/auth.dto';
import { BadRequestException } from 'src/common/error-handing/custom-exceptions/bad-request-exception';
import { UserRole } from '../../../generated/prisma/enums';
import { UnauthorizedException } from 'src/common/error-handing/custom-exceptions/unauthorized-exception';
import { ForbiddenException } from 'src/common/error-handing/custom-exceptions/forbidden-exception';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: SecurityJwtService,
  ) {}

  async registerUser(dto: UserRegister) {
    const email = dto?.email?.toLowerCase()?.trim();
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new BadRequestException('User with this email already exists');
    }
    const hashedPassword = await bcrypt.hash(dto?.password, 10);

    const roleMapping: Record<string, UserRole> = {
      admin: UserRole.ADMIN,
      teacher: UserRole.TEACHER,
      student: UserRole.STUDENT,
      ADMIN: UserRole.ADMIN,
      TEACHER: UserRole.TEACHER,
      STUDENT: UserRole.STUDENT,
    };
    const resolvedRole = roleMapping[dto?.role] ?? UserRole.STUDENT;

    const user = await this.prisma.user.create({
      data: {
        email,
        hashedPassword,
        role: resolvedRole,
        firstName: dto?.firstName,
        lastName: dto?.lastName,
      },
    });
    return {
      id: user?.id,
      email: user?.email,
      role: user?.role,
      isActive: user?.isActive,
      firstName: user?.firstName,
      lastName: user?.lastName,
      phoneNumber: user?.phoneNumber ?? null,
    };
  }
  async login(dto: LoginRequest): Promise<LoginResponse> {
    const email = dto?.email?.toLowerCase()?.trim();
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new BadRequestException(`Account not found for email ${email}`);
    }
    const isPasswordValid = await bcrypt.compare(
      dto?.password,
      user?.hashedPassword,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid password provided');
    }
    if (!user.isActive) {
      throw new ForbiddenException(
        'User account is inactive. Please contact support',
      );
    }
    const token = this.jwtService.generateToken({
      sub: user?.email,
      role: user?.role,
      id: user?.id,
    });
    return {
      token,
      id: user.id,
      email: user.email,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
    };
  }
}
