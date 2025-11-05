# DayPilot Supabase Setup Guide

This guide will help you set up Supabase for the DayPilot application.

## Prerequisites

- A Supabase account (free tier is fine)
- Node.js and npm installed

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in your project details:
   - **Name**: DayPilot
   - **Database Password**: Choose a strong password
   - **Region**: Select closest to you
5. Click "Create new project"
6. Wait for the project to be provisioned (~2 minutes)

## Step 2: Set Up the Database Schema

1. In your Supabase dashboard, navigate to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Copy the entire contents of `supabase-schema.sql` from this project
4. Paste it into the SQL Editor
5. Click **Run** (or press Cmd/Ctrl + Enter)
6. You should see success messages confirming the tables were created

## Step 3: Set Up Row Level Security (RLS) Policies

**⚠️ IMPORTANT: This step is required for signup to work!**

1. Still in the **SQL Editor**, click **New Query** again
2. Copy the entire contents of `supabase-rls-policies.sql` from this project
3. Paste it into the SQL Editor
4. Click **Run** (or press Cmd/Ctrl + Enter)
5. You should see success messages confirming all policies were created

These policies ensure:
- Users can only see and modify their own data
- New users can create their pilot profile during signup
- Security is maintained across all tables

## Step 4: Get Your API Keys

1. Go to **Project Settings** (gear icon in left sidebar)
2. Click on **API** in the settings menu
3. You'll need two values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon public** key (long string under "Project API keys")

## Step 5: Configure Environment Variables

1. In your DayPilot project root, create or edit `.env.local`
2. Add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

3. Replace the values with your actual URL and key from Step 4
4. **Important**: Never commit `.env.local` to git (it's already in .gitignore)

## Step 6: Verify the Setup

Restart your development server:

```bash
npm run dev
```

The Supabase client should now initialize successfully. Check the browser console for any errors.

## Database Structure

### Tables Overview

#### `pilots`
Stores user profiles for DayPilot
- `id` - UUID primary key
- `email` - Unique email address
- `callsign` - Unique pilot callsign
- `orbital_preference` - Preferred time of day (dawn/noon/dusk/night)
- `created_at` - Timestamp

#### `missions`
Records focus sessions/missions
- `id` - UUID primary key
- `pilot_id` - Foreign key to pilots
- `launch_time` - When the mission started
- `planned_duration` - Intended duration (minutes)
- `actual_duration` - Actual duration (minutes)
- `gravity_depth` - Focus depth reached (1-10)
- `mission_type` - Type of mission (focus, deep_work, study, etc.)
- `completed` - Whether mission was completed

#### `launch_windows`
Scheduled focus time blocks
- `id` - UUID primary key
- `pilot_id` - Foreign key to pilots
- `start_time` - Window start time
- `end_time` - Window end time
- `gravity_potential` - Predicted focus potential (1-10)
- `mission_type` - Type of mission
- `recommended` - AI-recommended window

#### `orbital_patterns`
Learning patterns about user's productivity by hour
- `pilot_id` - Foreign key to pilots
- `hour` - Hour of day (0-23)
- `average_gravity` - Average focus depth achieved
- `successful_launches` - Number of completed missions
- `abort_rate` - Percentage of aborted missions

## Using the Helper Functions

### Create a Pilot

```typescript
import { createPilot } from '@/app/lib/supabase';

const { data, error } = await createPilot(
  'pilot@example.com',
  'MAVERICK',
  'noon' // optional orbital preference
);
```

### Record a Mission

```typescript
import { recordMission } from '@/app/lib/supabase';

const { data, error } = await recordMission({
  pilot_id: 'user-uuid',
  planned_duration: 25,
  actual_duration: 25,
  gravity_depth: 8,
  mission_type: 'focus',
  completed: true,
});
```

### Get Launch Windows

```typescript
import { getLaunchWindows } from '@/app/lib/supabase';

const today = new Date();
const { data, error } = await getLaunchWindows('user-uuid', today);
```

### Update Orbital Pattern

```typescript
import { updateOrbitalPattern } from '@/app/lib/supabase';

const hour = new Date().getHours();
const { data, error } = await updateOrbitalPattern('user-uuid', hour, {
  gravityDepth: 8,
  completed: true,
});
```

## Row Level Security (RLS)

The database is configured with Row Level Security policies to ensure:

- Users can only access their own data
- Proper authentication is required for all operations
- Public read access for pilot profiles (for leaderboards, etc.)

## Testing the Setup

You can test the setup by running these queries in the Supabase SQL Editor:

```sql
-- Check if tables exist
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';

-- Count records (should be 0 initially)
SELECT 
  (SELECT COUNT(*) FROM pilots) as pilots,
  (SELECT COUNT(*) FROM missions) as missions,
  (SELECT COUNT(*) FROM launch_windows) as launch_windows,
  (SELECT COUNT(*) FROM orbital_patterns) as orbital_patterns;
```

## Troubleshooting

### "Missing Supabase environment variables" Error

- Double-check your `.env.local` file exists and has the correct variable names
- Restart your development server after adding environment variables
- Ensure no trailing spaces in the variable values

### Connection Errors

- Verify your Supabase project URL is correct
- Check that your anon key is the **anon public** key, not the service role key
- Ensure your Supabase project is active (not paused)

### RLS Policy Errors

- Make sure you're authenticated when trying to insert/update data
- Check the Supabase logs in the dashboard for detailed error messages
- Verify the `pilot_id` matches the authenticated user's ID

## Next Steps

1. Integrate authentication (Supabase Auth)
2. Build dashboard to display mission history
3. Create visualizations for orbital patterns
4. Implement AI-powered launch window recommendations
5. Add leaderboards and social features

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)

