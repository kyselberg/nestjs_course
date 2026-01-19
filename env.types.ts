export interface IEnv {
  APP_PORT: string;

  DB_USER: string;
  DB_PORT: string;
  DB_PASS: string;

  AWS_SECRET_ACCESS_KEY: string;
  AWS_ACCESS_KEY_ID: string;

  REDIS_HOST: string;
  REDIS_PORT: string;
}
