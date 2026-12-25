import fs from 'node:fs/promises';
import path from 'node:path';
import pg from 'pg';
import { env } from '../config/env.js';

const { Client } = pg;

async function migrate() {
  const connectionString = env.databaseUrlUnpooled || env.databaseUrl;

  if (!connectionString) {
    throw new Error('DATABASE_URL_UNPOOLED or DATABASE_URL must be configured.');
  }

  const schemaPath = path.resolve(import.meta.dirname, 'schema.sql');
  const sql = await fs.readFile(schemaPath, 'utf8');

  const client = new Client({
    connectionString,
    ssl: connectionString.includes('localhost') ? false : { rejectUnauthorized: false },
  });

  await client.connect();
  try {
    await client.query(sql);
    console.log('Database schema applied successfully.');
  } finally {
    await client.end();
  }
}

migrate().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
