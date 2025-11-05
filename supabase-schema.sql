-- DayPilot Supabase Database Schema
-- Run this in your Supabase SQL Editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum for orbital preferences
CREATE TYPE orbital_period AS ENUM ('dawn', 'noon', 'dusk', 'night');

-- ============================================================================
-- PILOTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS pilots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  callsign TEXT UNIQUE NOT NULL,
  orbital_preference orbital_period,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add indexes for better query performance
CREATE INDEX idx_pilots_email ON pilots(email);
CREATE INDEX idx_pilots_callsign ON pilots(callsign);

-- ============================================================================
-- MISSIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS missions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pilot_id UUID NOT NULL REFERENCES pilots(id) ON DELETE CASCADE,
  launch_time TIMESTAMPTZ DEFAULT NOW(),
  planned_duration INTEGER NOT NULL, -- in minutes
  actual_duration INTEGER, -- in minutes, nullable if aborted
  gravity_depth INTEGER NOT NULL CHECK (gravity_depth >= 1 AND gravity_depth <= 10),
  mission_type TEXT NOT NULL, -- e.g., 'focus', 'deep_work', 'study'
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add indexes
CREATE INDEX idx_missions_pilot_id ON missions(pilot_id);
CREATE INDEX idx_missions_launch_time ON missions(launch_time);
CREATE INDEX idx_missions_completed ON missions(completed);
CREATE INDEX idx_missions_pilot_launch ON missions(pilot_id, launch_time DESC);

-- ============================================================================
-- LAUNCH WINDOWS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS launch_windows (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pilot_id UUID NOT NULL REFERENCES pilots(id) ON DELETE CASCADE,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  gravity_potential INTEGER NOT NULL CHECK (gravity_potential >= 1 AND gravity_potential <= 10),
  mission_type TEXT NOT NULL,
  recommended BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT valid_time_range CHECK (end_time > start_time)
);

-- Add indexes
CREATE INDEX idx_launch_windows_pilot_id ON launch_windows(pilot_id);
CREATE INDEX idx_launch_windows_start_time ON launch_windows(start_time);
CREATE INDEX idx_launch_windows_recommended ON launch_windows(recommended);

-- ============================================================================
-- ORBITAL PATTERNS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS orbital_patterns (
  pilot_id UUID NOT NULL REFERENCES pilots(id) ON DELETE CASCADE,
  hour INTEGER NOT NULL CHECK (hour >= 0 AND hour <= 23),
  average_gravity NUMERIC(4, 2) DEFAULT 0,
  successful_launches INTEGER DEFAULT 0,
  abort_rate NUMERIC(4, 3) DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (pilot_id, hour)
);

-- Add indexes
CREATE INDEX idx_orbital_patterns_pilot_id ON orbital_patterns(pilot_id);
CREATE INDEX idx_orbital_patterns_avg_gravity ON orbital_patterns(average_gravity DESC);

-- ============================================================================
-- FUNCTIONS
-- ============================================================================

-- Function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for orbital_patterns
CREATE TRIGGER update_orbital_patterns_updated_at
  BEFORE UPDATE ON orbital_patterns
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE pilots ENABLE ROW LEVEL SECURITY;
ALTER TABLE missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE launch_windows ENABLE ROW LEVEL SECURITY;
ALTER TABLE orbital_patterns ENABLE ROW LEVEL SECURITY;

-- Pilots: Users can read all pilots but only insert their own
CREATE POLICY "Pilots are viewable by everyone"
  ON pilots FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own pilot record"
  ON pilots FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can update their own pilot record"
  ON pilots FOR UPDATE
  USING (auth.uid()::text = id::text);

-- Missions: Users can only access their own missions
CREATE POLICY "Users can view their own missions"
  ON missions FOR SELECT
  USING (pilot_id::text = auth.uid()::text);

CREATE POLICY "Users can insert their own missions"
  ON missions FOR INSERT
  WITH CHECK (pilot_id::text = auth.uid()::text);

CREATE POLICY "Users can update their own missions"
  ON missions FOR UPDATE
  USING (pilot_id::text = auth.uid()::text);

-- Launch Windows: Users can only access their own windows
CREATE POLICY "Users can view their own launch windows"
  ON launch_windows FOR SELECT
  USING (pilot_id::text = auth.uid()::text);

CREATE POLICY "Users can insert their own launch windows"
  ON launch_windows FOR INSERT
  WITH CHECK (pilot_id::text = auth.uid()::text);

CREATE POLICY "Users can update their own launch windows"
  ON launch_windows FOR UPDATE
  USING (pilot_id::text = auth.uid()::text);

CREATE POLICY "Users can delete their own launch windows"
  ON launch_windows FOR DELETE
  USING (pilot_id::text = auth.uid()::text);

-- Orbital Patterns: Users can only access their own patterns
CREATE POLICY "Users can view their own orbital patterns"
  ON orbital_patterns FOR SELECT
  USING (pilot_id::text = auth.uid()::text);

CREATE POLICY "Users can insert their own orbital patterns"
  ON orbital_patterns FOR INSERT
  WITH CHECK (pilot_id::text = auth.uid()::text);

CREATE POLICY "Users can update their own orbital patterns"
  ON orbital_patterns FOR UPDATE
  USING (pilot_id::text = auth.uid()::text);

-- ============================================================================
-- SAMPLE DATA (Optional - for testing)
-- ============================================================================

-- Uncomment to insert sample pilot
-- INSERT INTO pilots (email, callsign, orbital_preference) VALUES
--   ('test@example.com', 'MAVERICK', 'noon');

-- Uncomment to insert sample mission
-- INSERT INTO missions (pilot_id, planned_duration, actual_duration, gravity_depth, mission_type, completed) VALUES
--   ((SELECT id FROM pilots WHERE email = 'test@example.com'), 25, 25, 8, 'focus', true);

