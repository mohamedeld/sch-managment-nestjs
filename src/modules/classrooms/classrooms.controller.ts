import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ClassroomsService } from './classrooms.service';
import { JwtAuthGuard, Roles } from 'src/common/guards/auth.guard';
import { UserRole } from '../../../generated/prisma/enums';
import {
  AddStudentToClassroomRequest,
  AssignTeacherRequest,
  ClassroomCreate,
  ClassroomUpdate,
} from './dto/classroom.dto';
import { CurrentUser } from 'src/common/decorators/user.decorator';
import type { User } from '../../../generated/prisma/client';

@Controller('classrooms')
@UseGuards(JwtAuthGuard)
export class ClassroomsController {
  constructor(private readonly classroomService: ClassroomsService) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.CREATED)
  async createClassroom(@Body() body: ClassroomCreate) {
    return await this.classroomService.createClassroom(body);
  }

  @Put()
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.CREATED)
  async editClassroom(@Body() body: ClassroomUpdate) {
    return await this.classroomService.updateClassroom(body);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAllClassrooms() {
    return await this.classroomService.getClassrooms();
  }
  @Post('assign-teacher')
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.OK)
  async assignTeacher(@Body() body: AssignTeacherRequest) {
    return await this.classroomService.assignTeacherToClassroom(
      body.classroomId,
      body.teacherId,
    );
  }

  @Post('assign-student')
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.OK)
  async assignStudentAClassroom(@Body() body: AddStudentToClassroomRequest) {
    return await this.classroomService.assignStudentToClassroom(body);
  }

  @Get('my-students')
  @Roles(UserRole.TEACHER)
  @HttpCode(HttpStatus.OK)
  async getMyStudents(@CurrentUser() currentUser: User) {
    return await this.classroomService.getMyStudents(currentUser.id);
  }

  @Get('my-classmates')
  @Roles(UserRole.STUDENT)
  @HttpCode(HttpStatus.OK)
  async getMyClassmatesData(@CurrentUser() currentUser: User) {
    return await this.classroomService.getMyClassmates(currentUser);
  }
}
