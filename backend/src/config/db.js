import knex from 'knex';
import path from 'path';
import { fileURLToPath } from 'url';
import { env } from './env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const baseConfig = {
  client: env.dbClient,
  useNullAsDefault: true,
};

const dbConfig =
  env.dbClient === 'pg'
    ? {
        ...baseConfig,
        connection: {
          host: process.env.DB_HOST,
          port: Number(process.env.DB_PORT || 5432),
          user: process.env.DB_USER,
          password: process.env.DB_PASSWORD,
          database: process.env.DB_NAME,
        },
      }
    : {
        ...baseConfig,
        client: 'sqlite3',
        connection: {
          filename: path.resolve(__dirname, '../../', env.sqliteFilename),
        },
      };

export const db = knex(dbConfig);
