# DayPilot Supabase API Reference

Complete reference for all Supabase functions and React hooks.

## Table of Contents

- [Supabase Functions](#supabase-functions)
  - [Pilot Functions](#pilot-functions)
  - [Mission Functions](#mission-functions)
  - [Launch Window Functions](#launch-window-functions)
  - [Orbital Pattern Functions](#orbital-pattern-functions)
  - [Helper Utilities](#helper-utilities)
- [React Hooks](#react-hooks)
  - [useMission](#usemission)
  - [useOrbitalPatterns](#useorbitalpatterns)

---

## Supabase Functions

All functions are exported from `app/lib/supabase.ts`.

### Pilot Functions

#### `createPilot(email, callsign, orbital_preference?)`

Creates a new pilot profile in the database.

**Parameters:**
- `email: string` - Pilot's email address (must be unique)
- `callsign: string` - Pilot's callsign (must be unique)
- `orbital_preference?: 'dawn' | 'noon' | 'dusk' | 'night'` - Preferred time of day (optional)

**Returns:**
```typescript
Promise<{ data: Pilot | null; error: Error | null }>
```

**Example:**
```typescript
import { createPilot } from '@/app/lib/supabase';

const { data, error } = await createPilot(
  'pilot@example.com',
  'MAVERICK',
  'noon'
);

if (error) {
  console.error('Failed to create pilot:', error);
} else {
  console.log('Created pilot:', data);
}
```

---

#### `getPilot(pilotId)`

Retrieves a pilot by their ID.

**Parameters:**
- `pilotId: string` - The pilot's UUID

**Returns:**
```typescript
Promise<{ data: Pilot | null; error: Error | null }>
```

---

#### `getPilotByEmail(email)`

Retrieves a pilot by their email address.

**Parameters:**
- `email: string` - The pilot's email

**Returns:**
```typescript
Promise<{ data: Pilot | null; error: Error | null }>
```

---

### Mission Functions

#### `recordMission(missionData)`

Records a new focus mission to the database.

**Parameters:**
- `missionData: RecordMissionData`
  ```typescript
  {
    pilot_id: string;
    planned_duration: number;      // minutes
    actual_duration?: number;       // minutes
    gravity_depth: number;          // 1-10
    mission_type: string;           // 'focus', 'deep_work', etc.
    completed: boolean;
    launch_time?: string;           // ISO string, defaults to now
  }
  ```

**Returns:**
```typescript
Promise<{ data: Mission | null; error: Error | null }>
```

**Example:**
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

**Side Effects:**
- Automatically updates the pilot's orbital pattern for the launch hour

---

#### `getPilotMissions(pilotId, limit?)`

Retrieves all missions for a pilot, ordered by most recent first.

**Parameters:**
- `pilotId: string` - The pilot's UUID
- `limit?: number` - Optional limit on number of missions to return

**Returns:**
```typescript
Promise<{ data: Mission[] | null; error: Error | null }>
```

**Example:**
```typescript
// Get last 10 missions
const { data, error } = await getPilotMissions('user-uuid', 10);
```

---

#### `getPilotStats(pilotId)`

Calculates aggregate statistics for a pilot.

**Parameters:**
- `pilotId: string` - The pilot's UUID

**Returns:**
```typescript
Promise<{
  data: {
    totalMissions: number;
    completedMissions: number;
    totalFocusTime: number;           // minutes
    averageGravityDepth: number;
    completionRate: number;            // percentage
  } | null;
  error: Error | null;
}>
```

**Example:**
```typescript
const { data, error } = await getPilotStats('user-uuid');

if (data) {
  console.log(`Completion rate: ${data.completionRate.toFixed(1)}%`);
  console.log(`Total focus time: ${data.totalFocusTime} minutes`);
}
```

---

### Launch Window Functions

#### `getLaunchWindows(pilotId, date?)`

Retrieves all launch windows for a pilot on a specific date.

**Parameters:**
- `pilotId: string` - The pilot's UUID
- `date?: Date` - Date to get windows for (defaults to today)

**Returns:**
```typescript
Promise<{ data: LaunchWindow[] | null; error: Error | null }>
```

**Example:**
```typescript
// Get today's launch windows
const { data, error } = await getLaunchWindows('user-uuid');

// Get windows for a specific date
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const { data, error } = await getLaunchWindows('user-uuid', tomorrow);
```

---

#### `createLaunchWindow(windowData)`

Creates a new launch window.

**Parameters:**
- `windowData: CreateLaunchWindowData`
  ```typescript
  {
    pilot_id: string;
    start_time: string;             // ISO string
    end_time: string;               // ISO string
    gravity_potential: number;      // 1-10
    mission_type: string;
    recommended?: boolean;
  }
  ```

**Returns:**
```typescript
Promise<{ data: LaunchWindow | null; error: Error | null }>
```

---

#### `generateRecommendedWindows(pilotId, date?)`

Generates AI-recommended launch windows based on the pilot's orbital patterns.

**Parameters:**
- `pilotId: string` - The pilot's UUID
- `date?: Date` - Date to generate windows for (defaults to today)

**Returns:**
```typescript
Promise<{ data: LaunchWindow[] | null; error: Error | null }>
```

**Example:**
```typescript
// Generate recommended windows for today
const { data, error } = await generateRecommendedWindows('user-uuid');

if (data) {
  console.log(`Generated ${data.length} recommended windows`);
}
```

**How it works:**
1. Fetches pilot's top 5 best performing hours
2. Creates launch windows for those hours
3. Marks them as `recommended: true`
4. Calculates `gravity_potential` based on historical performance

---

### Orbital Pattern Functions

#### `updateOrbitalPattern(pilotId, hour, missionResult)`

Updates or creates an orbital pattern based on mission results.

**Parameters:**
- `pilotId: string` - The pilot's UUID
- `hour: number` - Hour of day (0-23)
- `missionResult: MissionResult`
  ```typescript
  {
    gravityDepth: number;    // 1-10
    completed: boolean;
  }
  ```

**Returns:**
```typescript
Promise<{ data: OrbitalPattern | null; error: Error | null }>
```

**Example:**
```typescript
const hour = new Date().getHours();
const { data, error } = await updateOrbitalPattern('user-uuid', hour, {
  gravityDepth: 8,
  completed: true,
});
```

**Note:** This function is called automatically by `recordMission()`.

---

#### `getOrbitalPatterns(pilotId)`

Retrieves all orbital patterns for a pilot (all 24 hours).

**Parameters:**
- `pilotId: string` - The pilot's UUID

**Returns:**
```typescript
Promise<{ data: OrbitalPattern[] | null; error: Error | null }>
```

---

#### `getBestLaunchHours(pilotId, limit?)`

Gets the pilot's best performing hours, sorted by average gravity.

**Parameters:**
- `pilotId: string` - The pilot's UUID
- `limit?: number` - Number of hours to return (default: 3)

**Returns:**
```typescript
Promise<{ data: OrbitalPattern[] | null; error: Error | null }>
```

**Example:**
```typescript
// Get top 3 best hours
const { data, error } = await getBestLaunchHours('user-uuid', 3);

if (data) {
  data.forEach(pattern => {
    console.log(`${pattern.hour}:00 - Avg Gravity: ${pattern.average_gravity}`);
  });
}
```

---

### Helper Utilities

#### `getOrbitalPeriod(hour)`

Converts an hour (0-23) to an orbital period.

**Parameters:**
- `hour: number` - Hour of day (0-23)

**Returns:**
- `'dawn'` - 5:00 AM to 9:59 AM
- `'noon'` - 10:00 AM to 4:59 PM
- `'dusk'` - 5:00 PM to 8:59 PM
- `'night'` - 9:00 PM to 4:59 AM

**Example:**
```typescript
import { getOrbitalPeriod } from '@/app/lib/supabase';

const period = getOrbitalPeriod(14); // Returns 'noon'
```

---

#### `formatDuration(minutes)`

Formats duration in minutes to a readable string.

**Parameters:**
- `minutes: number` - Duration in minutes

**Returns:**
- `string` - Formatted duration (e.g., "25m", "1h 30m", "2h")

**Example:**
```typescript
import { formatDuration } from '@/app/lib/supabase';

formatDuration(25);   // "25m"
formatDuration(90);   // "1h 30m"
formatDuration(120);  // "2h"
```

---

#### `calculateGravityPotential(patterns, hour)`

Calculates predicted focus potential for a specific hour based on patterns.

**Parameters:**
- `patterns: OrbitalPattern[]` - Array of orbital patterns
- `hour: number` - Hour to calculate potential for (0-23)

**Returns:**
- `number` - Gravity potential (1-10)

**Example:**
```typescript
import { getOrbitalPatterns, calculateGravityPotential } from '@/app/lib/supabase';

const { data: patterns } = await getOrbitalPatterns('user-uuid');
const potential = calculateGravityPotential(patterns, 14);
console.log(`Potential at 2 PM: ${potential}/10`);
```

---

## React Hooks

### useMission

Hook for managing missions - recording new missions, fetching mission history, and stats.

**Import:**
```typescript
import { useMission } from '@/app/hooks/useMission';
```

**Returns:**
```typescript
{
  missions: Mission[] | null;
  stats: PilotStats | null;
  isLoading: boolean;
  error: Error | null;
  recordNewMission: (data: RecordMissionData) => Promise<boolean>;
  loadMissions: (pilotId: string, limit?: number) => Promise<void>;
  loadStats: (pilotId: string) => Promise<void>;
  clearError: () => void;
}
```

**Example:**
```typescript
function MyComponent() {
  const { stats, loadStats, recordNewMission, isLoading } = useMission();

  useEffect(() => {
    loadStats('user-uuid');
  }, []);

  const handleComplete = async () => {
    const success = await recordNewMission({
      pilot_id: 'user-uuid',
      planned_duration: 25,
      actual_duration: 25,
      gravity_depth: 10,
      mission_type: 'focus',
      completed: true,
    });

    if (success) {
      // Reload stats
      await loadStats('user-uuid');
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Total Missions: {stats?.totalMissions}</h2>
      <p>Completion Rate: {stats?.completionRate}%</p>
    </div>
  );
}
```

---

### useOrbitalPatterns

Hook for managing orbital patterns and launch windows.

**Import:**
```typescript
import { useOrbitalPatterns } from '@/app/hooks/useOrbitalPatterns';
```

**Returns:**
```typescript
{
  patterns: OrbitalPattern[] | null;
  bestHours: OrbitalPattern[] | null;
  launchWindows: LaunchWindow[] | null;
  isLoading: boolean;
  error: Error | null;
  loadPatterns: (pilotId: string) => Promise<void>;
  loadBestHours: (pilotId: string, limit?: number) => Promise<void>;
  loadLaunchWindows: (pilotId: string, date?: Date) => Promise<void>;
  generateWindows: (pilotId: string, date?: Date) => Promise<void>;
  clearError: () => void;
}
```

**Example:**
```typescript
function MyComponent() {
  const { bestHours, loadBestHours, generateWindows } = useOrbitalPatterns();

  useEffect(() => {
    loadBestHours('user-uuid', 3);
  }, []);

  const handleGenerateWindows = async () => {
    await generateWindows('user-uuid');
  };

  return (
    <div>
      <h2>Your Best Hours</h2>
      {bestHours?.map(pattern => (
        <div key={pattern.hour}>
          {pattern.hour}:00 - Gravity: {pattern.average_gravity.toFixed(1)}
        </div>
      ))}
      <button onClick={handleGenerateWindows}>
        Generate Recommended Windows
      </button>
    </div>
  );
}
```

---

## Error Handling

All functions follow a consistent error handling pattern:

```typescript
const { data, error } = await someFunction();

if (error) {
  // Handle error
  console.error(error.message);
  return;
}

// Use data
console.log(data);
```

Hooks expose errors through state:

```typescript
const { data, error, isLoading } = useSomeHook();

if (error) {
  return <div>Error: {error.message}</div>;
}
```

---

## TypeScript Types

All types are exported from `app/types/index.ts`:

```typescript
import type {
  Pilot,
  Mission,
  LaunchWindow,
  OrbitalPattern,
  PilotStats,
  MissionType,
  OrbitalPeriod,
} from '@/app/types';
```

See `app/types/index.ts` for complete type definitions.

