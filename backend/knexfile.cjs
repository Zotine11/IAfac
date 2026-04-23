const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

module.exports = {
  development: {
    client: process.env.DB_CLIENT || 'sqlite3',
    connection:
      process.env.DB_CLIENT === 'pg'
        ? {
            host: process.env.DB_HOST,
            port: Number(process.env.DB_PORT || 5432),
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
          }
        : {
            filename: process.env.SQLITE_FILENAME || path.resolve(__dirname, 'db', 'dev.sqlite3'),
          },
    useNullAsDefault: true,
    migrations: {
      directory: path.resolve(__dirname, 'db/migrations'),
    },
    seeds: {
      directory: path.resolve(__dirname, 'db/seeds'),
    },
  },
};
