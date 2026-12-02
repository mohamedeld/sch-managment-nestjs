import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { ConsoleLogger, Logger } from '@nestjs/common';

import { AppModule } from './app.module';
import { IEnvironment } from './common/configration/environment.interface';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new ConsoleLogger({
      json: process.env.NODE_ENV === 'production',
    }),
  });
  app.enableCors({
    origin: '*',
    methods: 'GET, PUT, POST, DELETE',
    credentials: true,
  });
  app.setGlobalPrefix('api');
  const configService = app.get(ConfigService<IEnvironment>);
  const PORT = configService.getOrThrow<number>('port');

  await app.listen(PORT);
  Logger.log(`Server is running on http://localhost:${PORT}`, 'Bootstrap');
}
bootstrap();
