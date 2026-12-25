import pg from 'pg';
import { env } from './env.js';

const { Pool } = pg;

function createPool() {
  if (!env.databaseUrl) {
    return null;
  }

  const isLocal = env.databaseUrl.includes('localhost') || env.databaseUrl.includes('127.0.0.1');

  const pool = new Pool({
    connectionString: env.databaseUrl,
    ssl: isLocal ? false : { rejectUnauthorized: false },
  });

  pool.on('error', (err) => {
    console.error('Unexpected PostgreSQL pool error:', err);
  });

  return pool;
}

export const pool = createPool();

/**
 * Execute a parameterized SQL query against the PostgreSQL pool.
 * @param {string} text - SQL query string
 * @param {unknown[]} [params] - Query parameters
 */
export async function query(text, params = []) {
  if (!pool) {
    throw new Error('DATABASE_URL is not configured.');
  }
  return pool.query(text, params);
}

/**
 * Verify connectivity to the Neon PostgreSQL database.
 */
export async function checkDatabaseConnection() {
  if (!pool) {
    return { connected: false, error: 'DATABASE_URL is not configured' };
  }

  try {
    await pool.query('SELECT 1');
    return { connected: true };
  } catch (err) {
    return { connected: false, error: err.message };
  }
}

/**
 * Gracefully close the PostgreSQL connection pool.
 */
export async function closePool() {
  if (pool) {
    await pool.end();
  }
}
