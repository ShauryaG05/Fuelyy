import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { query } from '../config/db.js';
import { env } from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';
import { FUEL_TYPES } from './vehicle.controller.js';

const SALT_ROUNDS = 10;
const COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function validateAuthInput(body) {
  const { email, password } = body ?? {};

  if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
    throw new AppError('Email and password are required', 400);
  }

  if (!env.jwtSecret) {
    throw new AppError('JWT_SECRET is not configured', 500);
  }

  return {
    normalizedEmail: email.trim().toLowerCase(),
    password,
  };
}

function setAuthCookie(res, user) {
  const token = jwt.sign({ userId: user.id, email: user.email }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });

  res.cookie('token', token, {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'lax',
    maxAge: COOKIE_MAX_AGE_MS,
  });
}

export async function signup(req, res, next) {
  try {
    const { normalizedEmail, password } = validateAuthInput(req.body);
    const { name, username, vehicle, fuelType, odometer_reading } = req.body ?? {};

    if (typeof username !== 'string' || !username.trim()) {
      return next(new AppError('Username is required', 400));
    }

    const normalizedUsername = username.trim().toLowerCase();
    const trimmedName = typeof name === 'string' && name.trim() ? name.trim() : null;
    const trimmedVehicle = typeof vehicle === 'string' && vehicle.trim() ? vehicle.trim() : null;

    // The first vehicle is optional, but one that is given needs a fuel type.
    if (trimmedVehicle && !FUEL_TYPES.includes(fuelType)) {
      return next(new AppError('Fuel type must be petrol or diesel', 400));
    }
    if (trimmedVehicle && trimmedVehicle.length > 120) {
      return next(new AppError('Vehicle name must be 1 to 120 characters', 400));
    }

    let parsedOdometer = 0;
    if (odometer_reading !== undefined && odometer_reading !== null && odometer_reading !== '') {
      parsedOdometer = Number(odometer_reading);
      if (Number.isNaN(parsedOdometer) || parsedOdometer < 0) {
        return next(new AppError('Odometer reading must be a non-negative number', 400));
      }
    }

    const existingUser = await query('SELECT id FROM users WHERE email = $1 OR username = $2', [
      normalizedEmail,
      normalizedUsername,
    ]);
    if (existingUser.rows.length > 0) {
      return next(new AppError('User already exists with this email or username', 409));
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const result = await query(
      `WITH new_user AS (
         INSERT INTO users (name, username, email, password_hash, odometer_reading)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, name, username, email, odometer_reading, created_at
       ), first_vehicle AS (
         INSERT INTO vehicles (user_id, name, fuel_type)
         SELECT id, $6::varchar, $7::varchar FROM new_user WHERE $6::varchar IS NOT NULL
       )
       SELECT * FROM new_user`,
      [
        trimmedName,
        normalizedUsername,
        normalizedEmail,
        passwordHash,
        parsedOdometer,
        trimmedVehicle,
        trimmedVehicle ? fuelType : null,
      ]
    );

    const user = result.rows[0];
    setAuthCookie(res, user);

    return res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      user,
    });
  } catch (err) {
    if (err.code === '23505') {
      return next(new AppError('User already exists with this email or username', 409));
    }
    return next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { normalizedEmail, password } = validateAuthInput(req.body);

    const result = await query(
      `SELECT id, name, username, email, password_hash, odometer_reading, created_at
       FROM users
       WHERE email = $1`,
      [normalizedEmail]
    );

    if (result.rows.length === 0) {
      return next(new AppError('Invalid email or password', 401));
    }

    const userRecord = result.rows[0];
    const isPasswordValid = await bcrypt.compare(password, userRecord.password_hash);

    if (!isPasswordValid) {
      return next(new AppError('Invalid email or password', 401));
    }

    const user = {
      id: userRecord.id,
      name: userRecord.name,
      username: userRecord.username,
      email: userRecord.email,
      odometer_reading: userRecord.odometer_reading,
      created_at: userRecord.created_at,
    };

    setAuthCookie(res, user);

    return res.status(200).json({
      status: 'success',
      message: 'Logged in successfully',
      user,
    });
  } catch (err) {
    return next(err);
  }
}
