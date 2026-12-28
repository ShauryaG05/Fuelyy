import jwt from 'jsonwebtoken';
import { query } from '../config/db.js';
import { env } from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';

// Request body field -> records column, with the largest value that column can hold (see schema.sql).
const RECORD_FIELDS = {
  density: { column: 'density', max: 999 },
  costOfFuel: { column: 'cost_of_fuel', max: 9999999999.99 },
  litersCame: { column: 'liters_came', max: 200 },
  odometerReading: { column: 'odometer_reading', max: 99999999.99 },
  oldRange: { column: 'old_range', max: 99999999.99 },
  newRange: { column: 'new_range', max: 99999999.99 },
};

/**
 * Validate a refueling record and return its values keyed by column name.
 * @throws {AppError} 422 listing every missing or invalid field
 */
function infoCheck(body) {
  const record = {};
  const invalid = [];

  for (const [field, { column, max }] of Object.entries(RECORD_FIELDS)) {
    const value = body?.[field];
    // Number() turns '', true and [] into numbers, so check the type first.
    const isNumeric = typeof value === 'number' || (typeof value === 'string' && value.trim() !== '');
    const number = isNumeric ? Number(value) : NaN;

    if (Number.isFinite(number) && number >= 0 && number <= max) {
      record[column] = number;
    } else {
      invalid.push(field);
    }
  }

  if (invalid.length > 0) {
    throw new AppError(`Missing or invalid fields: ${invalid.join(', ')}`, 422);
  }

  return record;
}

/**
 * Read the logged-in user's id from the signed `token` cookie set at login/signup.
 * @throws {AppError} 401 if the cookie is missing, expired or tampered with
 */
export function getUserId(req) {
  if (!env.jwtSecret) {
    throw new AppError('JWT_SECRET is not configured', 500);
  }

  try {
    return jwt.verify(req.cookies?.token, env.jwtSecret).userId;
  } catch {
    throw new AppError('Please log in to continue', 401);
  }
}

export async function adduserRecord(req, res, next) {
  try {
    const userId = getUserId(req);
    const record = infoCheck(req.body);

    // The vehicle must be one of this user's own. Compared as text so a malformed id is just "not found".
    const vehicle = await query('SELECT id FROM vehicles WHERE id::text = $1 AND user_id = $2', [
      String(req.body?.vehicleId ?? ''),
      userId,
    ]);
    if (vehicle.rows.length === 0) {
      throw new AppError('Select one of your vehicles', 422);
    }

    // Column names come from RECORD_FIELDS, never from the request; values are parameterized.
    const columns = ['user_id', 'vehicle_id', ...Object.keys(record)];
    const placeholders = columns.map((_, index) => `$${index + 1}`);

    const result = await query(
      `INSERT INTO records (${columns.join(', ')})
       VALUES (${placeholders.join(', ')})
       RETURNING *`,
      [userId, vehicle.rows[0].id, ...Object.values(record)]
    );

    return res.status(201).json({
      status: 'success',
      message: 'Record saved successfully',
      record: result.rows[0],
    });
  } catch (err) {
    // Foreign key violation: the token is valid but that user no longer exists.
    if (err.code === '23503') {
      return next(new AppError('Please log in to continue', 401));
    }
    return next(err);
  }
}

/** Confirm the cookie belongs to a user who still exists, and return their profile. */
export async function getMe(req, res, next) {
  try {
    const userId = getUserId(req);

    const result = await query(
      `SELECT id, name, username, email, vehicle, odometer_reading, created_at
       FROM users
       WHERE id = $1`,
      [userId]
    );

    if (result.rows.length === 0) {
      throw new AppError('Please log in to continue', 401);
    }

    return res.status(200).json({
      status: 'success',
      message: 'User verified successfully',
      user: result.rows[0],
    });
  } catch (err) {
    return next(err);
  }
}
