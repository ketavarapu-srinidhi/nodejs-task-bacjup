import { DataSource } from 'typeorm';
import {
  DB_NAME, DB_PASSWORD, DB_USER, DB_HOST, DB_PORT,
} from './env';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: DB_HOST,
  port: DB_PORT,
  username: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  entities: ['src/entity/**/*.ts'],
  migrations: ['src/migration/**/*.ts'],
  synchronize: false,
  logging: false,
});
