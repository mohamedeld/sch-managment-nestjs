import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/common/guards/auth.guard';
import { UsersService } from './users.service';
import { CurrentUser } from 'src/common/decorators/user.decorator';
import type { User, UserRole } from '../../../generated/prisma/client';
import { ChangePasswordRequest, UserDto } from './dto/user.dto';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @HttpCode(HttpStatus.OK)
  async getMyProfile(@CurrentUser() currentUser: User) {
    return await this.usersService.getUserProfile(currentUser);
  }

  @Put('me')
  @HttpCode(HttpStatus.OK)
  async updateMyProfile(@CurrentUser() user: User, @Body() body: UserDto) {
    return await this.usersService.updateUserProfile(user, body);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async listUsers(@Query('role') role?: UserRole) {
    return await this.usersService.getAllUsers(role);
  }
  @Put('change-password')
  @HttpCode(HttpStatus.OK)
  async changeUserPassword(
    @CurrentUser() currentUser: User,
    @Body() body: ChangePasswordRequest,
  ) {
    return await this.usersService.changePassword(currentUser, body);
  }
}
