import { Injectable, OnModuleInit } from '@nestjs/common';
import pkg from 'pg';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client';
import { IEnvironment } from 'src/common/configration/environment.interface';

const { Pool } = pkg;

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor(configService: ConfigService<IEnvironment>) {
    const databaseUrl = configService.getOrThrow<string>('db_url');
    if (!databaseUrl) {
      throw new Error(
        'DATABASE_URL environment variable is missing or not loaded.',
      );
    }

    const pool = new Pool({ connectionString: databaseUrl });
    const adapter = new PrismaPg(pool);

    super({ adapter });
  }
  async onModuleInit() {
    await this.$connect();
  }
}
