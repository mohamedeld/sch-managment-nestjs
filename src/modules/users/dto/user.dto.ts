import { IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { UserRole } from '../../../../generated/prisma/enums';

export class UserDto {
  @IsString()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsOptional()
  lastName?: string;

  @IsString()
  @IsOptional()
  phoneNumber?: string;

  @IsString()
  @IsOptional()
  bio?: string;
}

export class UserResponse {
  id!: number;
  email!: string;
  role!: UserRole;
  firstName?: string | null;
  lastName?: string | null;
  isActive!: boolean;
  phoneNumber?: string;
  bio?: string;
  classroomId?: number | null;
}

export class ChangePasswordRequest {
  @IsString()
  @IsNotEmpty({ message: 'Current password is required' })
  currentPassword!: string;

  @IsString()
  @MinLength(3, { message: 'New password must be at least 3 characters long' })
  @IsNotEmpty({ message: 'New password is required' })
  newPassword!: string;
}
