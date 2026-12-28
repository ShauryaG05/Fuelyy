import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { query } from '../config/db.js';
import { env } from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';

const router = Router();

/** Set req.userId from the signed `token` cookie, or respond 401. */
function requireUser(req, _res, next) {
  try {
    req.userId = jwt.verify(req.cookies?.token, env.jwtSecret).userId;
  } catch {
    return next(new AppError('Please log in to continue', 401));
  }
  return next();
}

/**
 * km/L between two fuelings: distance driven since the previous one, divided by the fuel added then.
 * `mileage` is null, with the reason in `message`, when it cannot be calculated.
 */
function calculateMileage([latest, previous]) {
  if (!latest || !previous) {
    return { mileage: null, message: 'Add at least two records to see mileage' };
  }

  // NUMERIC columns arrive from Postgres as strings.
  const distance = Number(latest.odometer_reading) - Number(previous.odometer_reading);
  const liters = Number(previous.liters_came);

  if (!(distance > 0)) {
    return {
      mileage: null,
      message: 'Latest odometer reading must be higher than the previous one',
    };
  }
  if (!(liters > 0)) {
    return { mileage: null, message: 'Previous fuel quantity must be more than zero' };
  }

  return { mileage: Math.round((distance / liters) * 100) / 100, message: 'Mileage calculated' };
}

router.use(requireUser);

router.get('/mileage', async (req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT odometer_reading, liters_came
       FROM records
       WHERE user_id = $1 AND vehicle_id::text = $2
       ORDER BY created_at DESC
       LIMIT 2`,
      [req.userId, String(req.query.vehicleId ?? '')]
    );
    return res.status(200).json({ status: 'success', unit: 'km/L', ...calculateMileage(rows) });
  } catch (err) {
    return next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT records.*, vehicles.name AS vehicle_name
       FROM records
       LEFT JOIN vehicles ON vehicles.id = records.vehicle_id
       WHERE records.user_id = $1
       ORDER BY records.created_at DESC`,
      [req.userId]
    );
    return res.status(200).json({
      status: 'success',
      message: 'Records fetched successfully',
      records: rows,
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
