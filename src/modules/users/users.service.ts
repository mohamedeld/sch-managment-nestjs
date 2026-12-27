import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../../../generated/prisma/client';
import { PrismaService } from 'src/db/prisma.service';
import { NotFoundException } from 'src/common/error-handing/custom-exceptions/not-found-exception';
import { ChangePasswordRequest, UserDto } from './dto/user.dto';
import { UnauthorizedException } from 'src/common/error-handing/custom-exceptions/unauthorized-exception';

@Injectable()
export class UsersService {
  constructor(private prismaService: PrismaService) {}

  async getUserProfile(currentUser: User) {
    const user = await this.prismaService.user.findUnique({
      where: { id: currentUser?.id },
      include: { classroom: true, results: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
  async updateUserProfile(currentUser: User, dto: UserDto) {
    await this.prismaService.user.update({
      where: { id: currentUser.id },
      data: {
        firstName: dto.firstName,
        lastName: dto.lastName,
        phoneNumber: dto.phoneNumber,
        bio: dto.bio,
      },
    });

    // Return fresh user with relationships loaded
    return this.prismaService.user.findUnique({
      where: { id: currentUser.id },
      include: { classroom: true, results: true },
    });
  }
  async getAllUsers(role?: string | UserRole) {
    // Map incoming query string safely to Prisma's UserRole enum
    let resolvedRole: UserRole | undefined = undefined;

    if (role) {
      const roleMapping: Record<string, UserRole> = {
        admin: UserRole.ADMIN,
        teacher: UserRole.TEACHER,
        student: UserRole.STUDENT,
        ADMIN: UserRole.ADMIN,
        TEACHER: UserRole.TEACHER,
        STUDENT: UserRole.STUDENT,
      };

      resolvedRole = roleMapping[role];
    }

    return this.prismaService.user.findMany({
      where: resolvedRole ? { role: resolvedRole } : undefined,
      include: {
        classroom: true,
        results: true,
      },
    });
  }
  async changePassword(currentUser: User, dto: ChangePasswordRequest) {
    const isMatch = await bcrypt.compare(
      dto.currentPassword,
      currentUser.hashedPassword,
    );
    if (!isMatch) {
      throw new UnauthorizedException(
        'Current password provided is incorrect.',
      );
    }

    const hashedNewPassword = await bcrypt.hash(dto.newPassword, 10);
    await this.prismaService.user.update({
      where: { id: currentUser.id },
      data: { hashedPassword: hashedNewPassword },
    });
  }
}
