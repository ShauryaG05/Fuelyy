-- User account schema for Fuelyy
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(120),
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  vehicle VARCHAR(120),
  odometer_reading NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (odometer_reading >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Refueling records schema linked to users(id)
CREATE TABLE IF NOT EXISTS records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  density NUMERIC(10, 4) CHECK (density >= 0),
  cost_of_fuel NUMERIC(12, 2) NOT NULL CHECK (cost_of_fuel >= 0),
  liters_came NUMERIC(10, 2) NOT NULL CHECK (liters_came >= 0),
  odometer_reading NUMERIC(10, 2) NOT NULL CHECK (odometer_reading >= 0),
  old_range NUMERIC(10, 2) NOT NULL CHECK (old_range >= 0),
  new_range NUMERIC(10, 2) NOT NULL CHECK (new_range >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_records_user_id ON records (user_id);

-- Vehicles owned by a user; every refueling record belongs to one
CREATE TABLE IF NOT EXISTS vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(120) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, name)
);

ALTER TABLE records
  ADD COLUMN IF NOT EXISTS vehicle_id UUID REFERENCES vehicles(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_records_vehicle_id ON records (vehicle_id);

-- Backfill (safe to re-run): the signup vehicle becomes the user's first vehicle
INSERT INTO vehicles (user_id, name)
SELECT id, vehicle FROM users u
WHERE vehicle IS NOT NULL
  AND NOT EXISTS (SELECT 1 FROM vehicles v WHERE v.user_id = u.id);

-- and older records are linked to it
UPDATE records r SET vehicle_id = v.id
FROM (
  SELECT DISTINCT ON (user_id) id, user_id FROM vehicles ORDER BY user_id, created_at
) v
WHERE r.user_id = v.user_id AND r.vehicle_id IS NULL;
