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
