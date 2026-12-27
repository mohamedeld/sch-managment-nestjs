export interface IEnvironment {
  port: number;
  db_url: string;
  node_env: string;
  jwt_secret: string;
  expires_in: string;
}
