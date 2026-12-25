import { checkDatabaseConnection } from '../config/db.js';

export async function getHealth(_req, res, next) {
  try {
    const database = await checkDatabaseConnection();
    const status = database.connected ? 'ok' : 'degraded';

    res.status(200).json({
      status,
      timestamp: new Date().toISOString(),
      database,
    });
  } catch (err) {
    next(err);
  }
}
