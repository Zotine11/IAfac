import dotenv from 'dotenv';

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 4000),
  jwtSecret: process.env.JWT_SECRET || 'changeme',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',
  dbClient: process.env.DB_CLIENT || 'sqlite3',
  sqliteFilename: process.env.SQLITE_FILENAME || './db/dev.sqlite3',
  externalApiBaseUrl: process.env.EXTERNAL_API_BASE_URL || 'https://facportal.facilinformatica.com.br/api/instanciasfluxos',
  externalApiToken: process.env.EXTERNAL_API_TOKEN || '',
  externalApiUser: process.env.EXTERNAL_API_USER || '',
  externalApiPassword: process.env.EXTERNAL_API_PASSWORD || '',
  externalApiTimeoutMs: Number(process.env.EXTERNAL_API_TIMEOUT_MS || 6000),
  ticketMode: process.env.TICKET_MODE || 'mock',
  ticketAuthType: process.env.TICKET_AUTH_TYPE || 'bearer',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
};
