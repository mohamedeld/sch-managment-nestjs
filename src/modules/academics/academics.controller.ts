import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard, Roles } from 'src/common/guards/auth.guard';
import { AcademicsService } from './academics.service';
import type { User } from '../../../generated/prisma/client';
import { UserRole } from '../../../generated/prisma/client';
import { CurrentUser } from 'src/common/decorators/user.decorator';
import { AcademicResultCreate } from './dto/academic.dto';

@Controller('academics')
@UseGuards(JwtAuthGuard)
export class AcademicsController {
  constructor(private readonly academicService: AcademicsService) {}

  @Post('create')
  @Roles(UserRole.TEACHER)
  @HttpCode(HttpStatus.CREATED)
  async createAcademicResultApi(@Body() body: AcademicResultCreate) {
    return await this.academicService.createAcademicResult(body);
  }

  @Get('me')
  @Roles(UserRole.STUDENT)
  @HttpCode(HttpStatus.OK)
  async listMyResultsApi(@CurrentUser() currentUser: User) {
    return await this.academicService.getMyResults(currentUser.id);
  }
}
