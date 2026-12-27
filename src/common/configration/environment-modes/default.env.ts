import { IEnvironment } from '../environment.interface';

export const defaultEnv = (): IEnvironment => ({
  port: Number(process.env.PORT),
  node_env: process.env.NODE_ENV as string,
  db_url: process.env.DATABASE_URL as string,
  jwt_secret: process.env.SECRET_JWT_KEY as string,
  expires_in: process.env.EXPIRES_IN as string,
});
