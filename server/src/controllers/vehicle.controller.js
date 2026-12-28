import { query } from '../config/db.js';
import { AppError } from '../middleware/errorHandler.js';
import { getUserId } from './user.controller.js';

/** The logged-in user's vehicles, oldest first. */
export async function getVehicles(req, res, next) {
  try {
    const { rows } = await query(
      'SELECT id, name FROM vehicles WHERE user_id = $1 ORDER BY created_at',
      [getUserId(req)]
    );
    return res.status(200).json({ status: 'success', vehicles: rows });
  } catch (err) {
    return next(err);
  }
}

export async function addVehicle(req, res, next) {
  try {
    const userId = getUserId(req);
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';

    if (!name || name.length > 120) {
      throw new AppError('Vehicle name must be 1 to 120 characters', 422);
    }

    const { rows } = await query(
      'INSERT INTO vehicles (user_id, name) VALUES ($1, $2) RETURNING id, name',
      [userId, name]
    );
    return res.status(201).json({ status: 'success', vehicle: rows[0] });
  } catch (err) {
    if (err.code === '23505') {
      return next(new AppError('You already have a vehicle with this name', 409));
    }
    return next(err);
  }
}
