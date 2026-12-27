import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { IEnvironment } from '../configration/environment.interface';
import { SecurityJwtService } from './security.service';

@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService<IEnvironment>) => ({
        secret: configService.getOrThrow('jwt_secret'),
        signOptions: {
          expiresIn: configService.getOrThrow('expires_in'),
        },
      }),
    }),
  ],
  providers: [SecurityJwtService],
  exports: [JwtModule, SecurityJwtService],
})
export class SecurityModule {}
