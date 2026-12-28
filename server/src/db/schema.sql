-- User account schema for Fuelyy
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(120),
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  odometer_reading NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (odometer_reading >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Vehicles: each belongs to one user
CREATE TABLE IF NOT EXISTS vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(120) NOT NULL,
  fuel_type VARCHAR(10) NOT NULL CHECK (fuel_type IN ('petrol', 'diesel')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, name),
  UNIQUE (id, user_id) -- target of the records foreign key below
);

-- Refueling records: each belongs to one vehicle, and to that vehicle's owner
CREATE TABLE IF NOT EXISTS records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  vehicle_id UUID NOT NULL,
  density NUMERIC(10, 4) CHECK (density >= 0),
  cost_of_fuel NUMERIC(12, 2) NOT NULL CHECK (cost_of_fuel >= 0),
  liters_came NUMERIC(10, 2) NOT NULL CHECK (liters_came >= 0),
  odometer_reading NUMERIC(10, 2) NOT NULL CHECK (odometer_reading >= 0),
  old_range NUMERIC(10, 2) NOT NULL CHECK (old_range >= 0),
  new_range NUMERIC(10, 2) NOT NULL CHECK (new_range >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  FOREIGN KEY (vehicle_id, user_id) REFERENCES vehicles (id, user_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_records_user_id ON records (user_id);
CREATE INDEX IF NOT EXISTS idx_records_vehicle_id ON records (vehicle_id);
