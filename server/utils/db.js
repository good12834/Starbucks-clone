import mysql from 'mysql2/promise';
import logger from './logger.js';

export const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'starbucks_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  timezone: 'Z',
  decimalNumbers: true,
  charset: 'utf8mb4',
});

pool
  .getConnection()
  .then((conn) => {
    logger.info('✅  MySQL connected');
    conn.release();
  })
  .catch((err) => {
    logger.error('❌  MySQL connection failed', err);
  });
