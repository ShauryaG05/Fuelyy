import { query } from '../config/db.js';
import { AppError } from '../middleware/errorHandler.js';
import { getUserId } from './user.controller.js';

/** Must match the CHECK constraint on vehicles.fuel_type in schema.sql. */
export const FUEL_TYPES = ['petrol', 'diesel'];

/** The logged-in user's vehicles, oldest first. */
export async function getVehicles(req, res, next) {
  try {
    const { rows } = await query(
      'SELECT id, name, fuel_type FROM vehicles WHERE user_id = $1 ORDER BY created_at',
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

    const fuelType = req.body?.fuelType;
    if (!FUEL_TYPES.includes(fuelType)) {
      throw new AppError('Fuel type must be petrol or diesel', 422);
    }

    const { rows } = await query(
      `INSERT INTO vehicles (user_id, name, fuel_type) VALUES ($1, $2, $3)
       RETURNING id, name, fuel_type`,
      [userId, name, fuelType]
    );
    return res.status(201).json({ status: 'success', vehicle: rows[0] });
  } catch (err) {
    if (err.code === '23505') {
      return next(new AppError('You already have a vehicle with this name', 409));
    }
    return next(err);
  }
}
