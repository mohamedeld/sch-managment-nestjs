import { IEnvironment } from '../environment.interface';

export const defaultEnv = (): IEnvironment => ({
  port: Number(process.env.PORT),
  node_env: process.env.NODE_ENV as string,
  db_url: process.env.DATABASE_URL as string,
});
