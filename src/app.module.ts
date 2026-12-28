import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { envSchema } from './common/configration/env-schema.validation';
import configMapping from './common/configration/configMapping';
import { SecurityModule } from './common/security/security.module';
import { AuthModule } from './modules/auth/auth.module';
import { PrismaModule } from './db/prisma.module';
import { UsersModule } from './modules/users/users.module';
import { ClassroomsModule } from './modules/classrooms/classrooms.module';
import { AcademicsModule } from './modules/academics/academics.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envSchema,
      load: [configMapping],
    }),
    PrismaModule,
    SecurityModule,
    AuthModule,
    UsersModule,
    ClassroomsModule,
    AcademicsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
