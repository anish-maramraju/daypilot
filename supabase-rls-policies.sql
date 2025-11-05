-- ===================================
-- DayPilot - Row Level Security Policies
-- ===================================
-- Run these in your Supabase SQL Editor to fix the signup error

-- 1. Enable RLS on pilots table (if not already enabled)
ALTER TABLE pilots ENABLE ROW LEVEL SECURITY;

-- 2. Allow users to INSERT their own pilot profile during signup
CREATE POLICY "Users can create their own pilot profile"
ON pilots
FOR INSERT
TO authenticated, anon
WITH CHECK (auth.uid() = id);

-- 3. Allow users to READ their own pilot profile
CREATE POLICY "Users can view their own pilot profile"
ON pilots
FOR SELECT
TO authenticated
USING (auth.uid() = id);

-- 4. Allow users to UPDATE their own pilot profile
CREATE POLICY "Users can update their own pilot profile"
ON pilots
FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- ===================================
-- Policies for other tables (optional, add as needed)
-- ===================================

-- MISSIONS table
ALTER TABLE missions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own missions"
ON missions
FOR SELECT
TO authenticated
USING (pilot_id = auth.uid());

CREATE POLICY "Users can create their own missions"
ON missions
FOR INSERT
TO authenticated
WITH CHECK (pilot_id = auth.uid());

CREATE POLICY "Users can update their own missions"
ON missions
FOR UPDATE
TO authenticated
USING (pilot_id = auth.uid())
WITH CHECK (pilot_id = auth.uid());

-- LAUNCH_WINDOWS table
ALTER TABLE launch_windows ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own launch windows"
ON launch_windows
FOR SELECT
TO authenticated
USING (pilot_id = auth.uid());

CREATE POLICY "Users can create their own launch windows"
ON launch_windows
FOR INSERT
TO authenticated
WITH CHECK (pilot_id = auth.uid());

CREATE POLICY "Users can update their own launch windows"
ON launch_windows
FOR UPDATE
TO authenticated
USING (pilot_id = auth.uid())
WITH CHECK (pilot_id = auth.uid());

CREATE POLICY "Users can delete their own launch windows"
ON launch_windows
FOR DELETE
TO authenticated
USING (pilot_id = auth.uid());

-- ORBITAL_PATTERNS table
ALTER TABLE orbital_patterns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own orbital patterns"
ON orbital_patterns
FOR SELECT
TO authenticated
USING (pilot_id = auth.uid());

CREATE POLICY "Users can create their own orbital patterns"
ON orbital_patterns
FOR INSERT
TO authenticated
WITH CHECK (pilot_id = auth.uid());

CREATE POLICY "Users can update their own orbital patterns"
ON orbital_patterns
FOR UPDATE
TO authenticated
USING (pilot_id = auth.uid())
WITH CHECK (pilot_id = auth.uid());

-- ===================================
-- DONE! Now try signing up again 🚀
-- ===================================

