# CLAUDE.md - DayPilot AI Assistant Guide

> **Last Updated:** 2025-11-14
> **Version:** 0.1.0
> **Branch:** claude/claude-md-mhy4mpa4tqieo5c8-01AV7PCzt2ugktYgMvrUE1jm

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture & Tech Stack](#architecture--tech-stack)
3. [Directory Structure](#directory-structure)
4. [Key Conventions](#key-conventions)
5. [Database Schema](#database-schema)
6. [Authentication Flow](#authentication-flow)
7. [State Management](#state-management)
8. [Component Patterns](#component-patterns)
9. [API Routes](#api-routes)
10. [Development Workflow](#development-workflow)
11. [Common Tasks](#common-tasks)
12. [Environment Setup](#environment-setup)
13. [Troubleshooting](#troubleshooting)

---

## Project Overview

**DayPilot** is an AI-powered academic scheduling application that helps students optimize their study schedules based on productivity patterns and deadlines.

### Core Features

- **AI-Powered Scheduling**: Uses OpenAI GPT-4o-mini to generate intelligent study schedules
- **Focus Timer**: Immersive "Gravity Well" focus timer with space-themed animations
- **Productivity Learning**: Tracks user patterns to improve future recommendations
- **Assignment Management**: Track deadlines, difficulty, and time estimates
- **Real-time Sync**: Supabase backend with PostgreSQL and real-time capabilities
- **Space Theme**: Entire app uses space/orbital metaphors for UI/UX

### Space Theme Metaphors

Understanding these metaphors is critical for working with this codebase:

| Term | Meaning |
|------|---------|
| **Pilot** | User/Student |
| **Callsign** | User's nickname |
| **Mission** | Focus session/work block |
| **Launch Window** | Scheduled time slot |
| **Orbital Pattern** | Productivity rhythm/pattern |
| **Gravity Depth** | Focus intensity (1-10 scale) |
| **Orbital Preference** | Preferred time of day (dawn/noon/dusk/night) |
| **Docking Station** | Fixed commitment (class, meal, sleep) |

---

## Architecture & Tech Stack

### Core Framework

- **Next.js 16.0.1** - App Router (not Pages Router)
- **React 19.2.0** - Latest version with concurrent features
- **TypeScript 5** - Strict mode enabled
- **Node.js** - ES2017 target

### Backend & Database

- **Supabase** (^2.79.0)
  - PostgreSQL database
  - Built-in authentication (email/password)
  - Row Level Security (RLS) enabled
  - Real-time subscriptions available

### AI & External Services

- **OpenAI** (^6.8.1)
  - Model: `gpt-4o-mini`
  - JSON mode for structured outputs
  - Fallback to rule-based scheduling if API key missing

### UI & Styling

- **Tailwind CSS 4** - Utility-first CSS
- **Framer Motion** (^12.23.24) - Animation library
- **Lucide React** (^0.552.0) - Icon library
- **Recharts** (^3.3.0) - Data visualization

### Utilities

- **date-fns** (^4.1.0) - Date manipulation
- **ESLint 9** - Code linting with Next.js config

---

## Directory Structure

```
/home/user/daypilot/
├── app/                           # Next.js App Router
│   ├── api/                       # API routes
│   │   └── generate-schedule/     # AI scheduling endpoint
│   │       └── route.ts           # POST handler for schedule generation
│   ├── auth/                      # Authentication pages
│   │   ├── login/page.tsx         # Login page
│   │   └── signup/page.tsx        # Signup page
│   ├── components/                # Reusable React components (~13 files, 6,469 LOC)
│   │   ├── GravityWell.tsx        # Focus timer component
│   │   ├── MissionCommand.tsx     # Dashboard main view
│   │   ├── AIChatScheduler.tsx    # AI chat interface
│   │   ├── AdaptiveSchedule.tsx   # Dynamic schedule display
│   │   ├── SpaceBackground.tsx    # Animated canvas background
│   │   └── ...                    # Other components
│   ├── dashboard/                 # Main app dashboard
│   │   └── page.tsx               # Protected route
│   ├── hooks/                     # Custom React hooks
│   │   ├── useOrbitalPatterns.ts  # Productivity patterns hook
│   │   └── useMission.ts          # Mission data hook
│   ├── lib/                       # Utility functions & integrations
│   │   └── supabase.ts            # Supabase client & helper functions
│   ├── types/                     # TypeScript type definitions
│   │   └── index.ts               # All app types
│   ├── [other pages]/             # Feature pages (about, settings, etc.)
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Home page (redirects to /landing)
│   └── globals.css                # Global styles + Tailwind imports
├── public/                        # Static assets
├── .env.local                     # Environment variables (gitignored)
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript configuration
├── next.config.ts                 # Next.js configuration
└── README.md                      # Basic setup instructions
```

### Important Path Alias

The `@/*` alias maps to the **root directory** (not `app/`):

```typescript
// tsconfig.json
"paths": { "@/*": ["./*"] }

// Usage:
import { Pilot } from '@/app/types'           // ✅ Correct
import { createClient } from '@/app/lib/supabase'  // ✅ Correct
```

---

## Key Conventions

### File Naming

- **Components**: PascalCase (e.g., `GravityWell.tsx`)
- **Pages**: `page.tsx` in route folders (Next.js App Router)
- **API Routes**: `route.ts` in API folders
- **Hooks**: camelCase with `use` prefix (e.g., `useMission.ts`)
- **Types**: `index.ts` in `types/` folder
- **Utilities**: camelCase (e.g., `supabase.ts`)

### Code Style

1. **TypeScript**
   - Strict mode enabled
   - Use interfaces for object shapes
   - Export types from `app/types/index.ts`
   - Type all function parameters and returns

2. **React Components**
   - Functional components only (no class components)
   - Use hooks for state and side effects
   - Props interfaces defined in component file or `types/index.ts`
   - Use Framer Motion for animations

3. **Imports**
   - Use `@/` alias for all app imports
   - Group imports: React → Third-party → Local
   - Avoid circular dependencies

4. **Styling**
   - Tailwind utility classes only (no CSS modules)
   - Use CSS variables from `globals.css` for theme colors
   - Responsive: mobile-first approach
   - Dark mode by default

5. **Async/Await**
   - Prefer async/await over promises
   - Always handle errors with try/catch
   - Use loading states in components

### Naming Patterns

**Variables:**
```typescript
// Use space theme terminology
const pilot = await getPilot(userId)
const mission = await createMission(sessionData)
const launchWindows = await getScheduledSlots()

// Not: user, session, timeSlots
```

**Functions:**
```typescript
// Database operations
async function getPilot(id: string)
async function createMission(data: Mission)
async function updateOrbitalPattern(pattern: OrbitalPattern)

// Use descriptive verbs
async function generateScheduleWithAI(assignments: Assignment[])
async function calculatePriorityScore(assignment: Assignment)
```

---

## Database Schema

### Tables Overview

All tables use UUID primary keys and timestamps. Row Level Security (RLS) is enabled.

#### 1. `pilots` - User Profiles

```sql
CREATE TABLE pilots (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT NOT NULL,
  callsign TEXT NOT NULL,
  orbital_preference TEXT CHECK (orbital_preference IN ('dawn', 'noon', 'dusk', 'night')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

**TypeScript Type:**
```typescript
interface Pilot {
  id: string;
  email: string;
  callsign: string;
  orbital_preference: OrbitalPeriod | null;
  created_at: string;
}

type OrbitalPeriod = 'dawn' | 'noon' | 'dusk' | 'night';
```

**RLS Policy:** Users can only read/write their own row (`auth.uid() = id`)

#### 2. `missions` - Focus Session Records

```sql
CREATE TABLE missions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pilot_id UUID REFERENCES pilots(id) ON DELETE CASCADE,
  launch_time TIMESTAMPTZ NOT NULL,
  planned_duration INTEGER NOT NULL,      -- minutes
  actual_duration INTEGER,                -- minutes (nullable until completed)
  gravity_depth INTEGER CHECK (gravity_depth BETWEEN 1 AND 10),
  mission_type TEXT NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

**TypeScript Type:**
```typescript
interface Mission {
  id: string;
  pilot_id: string;
  launch_time: string;  // ISO timestamp
  planned_duration: number;
  actual_duration: number | null;
  gravity_depth: number;  // 1-10
  mission_type: string;
  completed: boolean;
  created_at?: string;
}
```

#### 3. `launch_windows` - Scheduled Time Slots

```sql
CREATE TABLE launch_windows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pilot_id UUID REFERENCES pilots(id) ON DELETE CASCADE,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  gravity_potential INTEGER CHECK (gravity_potential BETWEEN 0 AND 10),
  mission_type TEXT NOT NULL,
  recommended BOOLEAN DEFAULT FALSE,      -- AI-generated vs user-created
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

**TypeScript Type:**
```typescript
interface LaunchWindow {
  id: string;
  pilot_id: string;
  start_time: string;
  end_time: string;
  gravity_potential: number;  // 0-10
  mission_type: string;
  recommended: boolean;
  created_at?: string;
}
```

#### 4. `orbital_patterns` - AI Learning Data

```sql
CREATE TABLE orbital_patterns (
  pilot_id UUID REFERENCES pilots(id) ON DELETE CASCADE,
  hour INTEGER CHECK (hour BETWEEN 0 AND 23),
  average_gravity FLOAT NOT NULL,
  successful_launches INTEGER DEFAULT 0,
  abort_rate FLOAT CHECK (abort_rate BETWEEN 0 AND 1),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (pilot_id, hour)
);
```

**TypeScript Type:**
```typescript
interface OrbitalPattern {
  pilot_id: string;
  hour: number;  // 0-23
  average_gravity: number;
  successful_launches: number;
  abort_rate: number;  // 0-1
  updated_at?: string;
}
```

**Purpose:** Tracks productivity patterns by hour to improve AI scheduling.

#### 5. Additional Tables (Referenced but Schema TBD)

- `assignments` - Student assignments/tasks
- `docking_stations` - Fixed commitments (classes, meals, sleep)
- `time_patterns` - Estimated vs actual time tracking

---

## Authentication Flow

### Setup

**Supabase Configuration:**
- Auth provider: Email/Password (magic links not enabled)
- Confirmation emails: Disabled (instant signup)
- RLS policies enforce user isolation

### Key Functions

All auth functions are in `/app/lib/supabase.ts`:

```typescript
// Sign up new user
async function signUp(email: string, password: string, callsign: string)

// Sign in existing user
async function signIn(email: string, password: string)

// Sign out
async function signOut()

// Get current user
async function getCurrentUser()

// Get Supabase client
function createClient()
```

### Auth Flow Diagram

```
┌─────────────┐
│  /signup    │
└──────┬──────┘
       │
       ├─→ signUp(email, password, callsign)
       │   ├─→ Supabase Auth creates user
       │   ├─→ Insert into pilots table
       │   └─→ Return session
       │
       ├─→ Redirect to /dashboard
       │
┌──────┴──────┐
│  /dashboard │ (Protected Route)
└──────┬──────┘
       │
       ├─→ Check auth with getCurrentUser()
       │   ├─→ If authenticated: Show dashboard
       │   └─→ If not: Redirect to /auth/login
       │
┌──────┴──────┐
│   /login    │
└──────┬──────┘
       │
       ├─→ signIn(email, password)
       │   └─→ Supabase Auth validates
       │
       └─→ Redirect to /dashboard
```

### Protecting Routes

**Client-side protection** (for UX, not security - RLS is the security layer):

```typescript
// app/dashboard/page.tsx
'use client'

export default function DashboardPage() {
  const router = useRouter()

  useEffect(() => {
    async function checkAuth() {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/auth/login')
      }
    }
    checkAuth()
  }, [router])

  // ... rest of component
}
```

---

## State Management

### Architecture: No Global State Library

This project does NOT use Redux, Zustand, or Context API. State is managed through:

1. **Local Component State** (useState)
2. **Custom Hooks** (business logic)
3. **Direct Supabase Calls** (data layer)

### Pattern: Colocation

State is kept as close as possible to where it's used:

```typescript
// ❌ Avoid: Global state for everything
const globalStore = { missions, pilots, patterns, ... }

// ✅ Correct: Component-scoped state
function MissionCommand() {
  const [missions, setMissions] = useState<Mission[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadMissions() {
      setLoading(true)
      const data = await getMissions(pilotId)
      setMissions(data)
      setLoading(false)
    }
    loadMissions()
  }, [pilotId])
}
```

### Custom Hooks Pattern

Extract reusable data-fetching logic into hooks:

```typescript
// app/hooks/useMission.ts
export function useMission(pilotId: string) {
  const [missions, setMissions] = useState<Mission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchMissions() {
      try {
        setLoading(true)
        const data = await getMissions(pilotId)
        setMissions(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchMissions()
  }, [pilotId])

  return { missions, loading, error }
}

// Usage in component
function MissionDashboard() {
  const { missions, loading, error } = useMission(currentPilotId)

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage error={error} />
  return <MissionList missions={missions} />
}
```

### Data Flow

```
┌──────────────────┐
│   Component      │  useState, useEffect
└────────┬─────────┘
         │
         ├─→ Custom Hook (useMission, useOrbitalPatterns)
         │
┌────────┴─────────┐
│   Supabase Lib   │  /app/lib/supabase.ts
└────────┬─────────┘
         │
┌────────┴─────────┐
│   Supabase SDK   │  @supabase/supabase-js
└────────┬─────────┘
         │
┌────────┴─────────┐
│   PostgreSQL     │  Database with RLS
└──────────────────┘
```

### When to Create a Custom Hook

Create a hook when:
- ✅ Logic is reused in 2+ components
- ✅ Complex data fetching with loading/error states
- ✅ Subscriptions or real-time updates
- ✅ Derived state calculations

Don't create a hook when:
- ❌ Used only once in one component
- ❌ Simple useState that doesn't need abstraction
- ❌ No logic to encapsulate

---

## Component Patterns

### File Structure

```typescript
// app/components/GravityWell.tsx
'use client'  // If uses hooks or browser APIs

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, X } from 'lucide-react'
import type { GravityWellProps } from '@/app/types'

export function GravityWell({ duration, onComplete, onAbort }: GravityWellProps) {
  // 1. State
  const [isRunning, setIsRunning] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)

  // 2. Derived state
  const remainingSeconds = (duration * 60) - elapsedSeconds
  const progress = (elapsedSeconds / (duration * 60)) * 100

  // 3. Effects
  useEffect(() => {
    // Timer logic
  }, [isRunning])

  // 4. Handlers
  const handleStart = () => setIsRunning(true)
  const handlePause = () => setIsRunning(false)
  const handleAbort = () => {
    setIsRunning(false)
    onAbort?.()
  }

  // 5. Render
  return (
    <div className="fixed inset-0 bg-spaceBlack z-50">
      {/* Component JSX */}
    </div>
  )
}
```

### Key Components Reference

#### GravityWell - Focus Timer

**Location:** `/app/components/GravityWell.tsx`

**Purpose:** Full-screen immersive focus timer with space animations

**Props:**
```typescript
interface GravityWellProps {
  duration: number;      // Minutes
  onComplete?: () => void;
  onAbort?: () => void;
}
```

**Usage:**
```typescript
<GravityWell
  duration={25}
  onComplete={() => saveMission()}
  onAbort={() => logAbort()}
/>
```

#### MissionCommand - Dashboard

**Location:** `/app/components/MissionCommand.tsx`

**Purpose:** Main dashboard view showing assignments and schedule

**Features:**
- Assignment list with deadlines
- AI scheduling integration
- Launch window display

#### AIChatScheduler - AI Chat Interface

**Location:** `/app/components/AIChatScheduler.tsx`

**Purpose:** Floating chat modal for AI schedule generation

**Usage:**
```typescript
<AIChatScheduler
  assignments={assignments}
  dockingStations={fixedCommitments}
  onScheduleGenerated={(sessions) => updateCalendar(sessions)}
/>
```

#### SpaceBackground - Animated Canvas

**Location:** `/app/components/SpaceBackground.tsx`

**Purpose:** Canvas-rendered starfield and planet animations

**Performance:** Uses requestAnimationFrame, cleans up on unmount

---

## API Routes

### POST /api/generate-schedule

**Location:** `/app/api/generate-schedule/route.ts`

**Purpose:** Generate AI-optimized study schedule

**Request Body:**
```typescript
{
  assignments: Assignment[];           // Tasks to schedule
  dockingStations: DockingStation[];  // Fixed commitments
  timePatterns: TimePattern[];         // Historical data
  preferences: SchedulePreferences;    // User preferences
  currentDate: string;                 // ISO date
  targetDate: string;                  // Which day to schedule
}
```

**Response:**
```typescript
{
  sessions: WorkSession[];      // Scheduled work blocks
  warnings: string[];           // Urgent issues (e.g., conflicts)
  insights: string[];           // AI recommendations
  alternativeCount: number;     // Other schedules available
  totalScheduledHours: number;  // Sum of all sessions
  averageConfidence: number;    // AI confidence (0-1)
}
```

**AI Logic:**

1. **Priority Scoring:**
   ```typescript
   priority = (urgency * difficulty * gradeWeight) / daysUntilDue
   ```

2. **Time Estimation:**
   - Uses historical patterns if available
   - Adjusts based on assignment type and difficulty
   - Adds buffer for historically underestimated tasks

3. **Slot Selection:**
   - Respects orbital preference (dawn/noon/dusk/night)
   - Avoids docking stations (fixed commitments)
   - Prefers high-productivity hours from orbital patterns
   - Groups similar assignments

4. **Fallback Mode:**
   - If `OPENAI_API_KEY` is missing, uses rule-based algorithm
   - Still functional for development/testing

**Error Handling:**
```typescript
// Handle gracefully in UI
try {
  const response = await fetch('/api/generate-schedule', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestData)
  })

  if (!response.ok) {
    throw new Error('Schedule generation failed')
  }

  const schedule = await response.json()
  // Update UI
} catch (error) {
  console.error('AI scheduling error:', error)
  // Show user-friendly error message
}
```

---

## Development Workflow

### Getting Started

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd daypilot
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```

   Required variables:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   OPENAI_API_KEY=your-openai-key  # Optional for development
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

   Open http://localhost:3000

### Branch Strategy

**Main Branch:** `main` (or master)

**Feature Branches:**
- Pattern: `claude/claude-md-<session-id>`
- Current: `claude/claude-md-mhy4mpa4tqieo5c8-01AV7PCzt2ugktYgMvrUE1jm`

**Workflow:**
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
# ... code ...

# Commit with descriptive message
git add .
git commit -m "Add feature: AI chat scheduler modal"

# Push to remote
git push -u origin feature/new-feature
```

### Commit Message Format

Use clear, descriptive commit messages:

```
✅ Good:
- "Add authentication and dashboard pages"
- "Fix React key errors in mission list"
- "Implement AI scheduling with GPT-4o-mini"
- "Update orbital patterns calculation logic"

❌ Bad:
- "Update"
- "Fix bugs"
- "WIP"
- "asdf"
```

### Testing

**Currently:** No automated tests configured

**Recommended Setup:**
- Jest + React Testing Library for components
- Playwright for E2E tests
- Vitest for unit tests

**Manual Testing Checklist:**
1. Sign up flow (create account)
2. Sign in flow (existing account)
3. Dashboard loads with assignments
4. AI schedule generation works
5. Gravity Well timer functions correctly
6. Data persists across sessions

---

## Common Tasks

### Adding a New Component

1. **Create component file:**
   ```bash
   # Create in app/components/
   touch app/components/NewComponent.tsx
   ```

2. **Define types in app/types/index.ts:**
   ```typescript
   export interface NewComponentProps {
     data: string;
     onAction: () => void;
   }
   ```

3. **Implement component:**
   ```typescript
   'use client'

   import type { NewComponentProps } from '@/app/types'

   export function NewComponent({ data, onAction }: NewComponentProps) {
     return (
       <div className="p-4 bg-gradient-to-r from-nebulaPurple to-thrustCyan">
         {data}
       </div>
     )
   }
   ```

4. **Use in page:**
   ```typescript
   import { NewComponent } from '@/app/components/NewComponent'

   <NewComponent data="test" onAction={() => {}} />
   ```

### Adding a New Database Table

1. **Create migration in Supabase dashboard**

2. **Define TypeScript type:**
   ```typescript
   // app/types/index.ts
   export interface NewTable {
     id: string;
     pilot_id: string;
     created_at: string;
     // ... other fields
   }
   ```

3. **Add helper functions:**
   ```typescript
   // app/lib/supabase.ts
   export async function getNewTableData(pilotId: string) {
     const supabase = createClient()
     const { data, error } = await supabase
       .from('new_table')
       .select('*')
       .eq('pilot_id', pilotId)

     if (error) throw error
     return data as NewTable[]
   }
   ```

4. **Set up RLS policies:**
   ```sql
   -- In Supabase SQL editor
   ALTER TABLE new_table ENABLE ROW LEVEL SECURITY;

   CREATE POLICY "Users can read own data"
   ON new_table FOR SELECT
   USING (auth.uid() = pilot_id);

   CREATE POLICY "Users can insert own data"
   ON new_table FOR INSERT
   WITH CHECK (auth.uid() = pilot_id);
   ```

### Adding a New API Route

1. **Create route folder:**
   ```bash
   mkdir -p app/api/my-endpoint
   touch app/api/my-endpoint/route.ts
   ```

2. **Implement handler:**
   ```typescript
   // app/api/my-endpoint/route.ts
   import { NextRequest, NextResponse } from 'next/server'

   export async function POST(request: NextRequest) {
     try {
       const body = await request.json()

       // Process request
       const result = await processData(body)

       return NextResponse.json({ success: true, data: result })
     } catch (error) {
       return NextResponse.json(
         { success: false, error: error.message },
         { status: 500 }
       )
     }
   }
   ```

3. **Call from client:**
   ```typescript
   const response = await fetch('/api/my-endpoint', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ data: 'value' })
   })

   const result = await response.json()
   ```

### Modifying AI Scheduling Logic

**Location:** `/app/api/generate-schedule/route.ts`

**Key areas to modify:**

1. **Priority calculation:**
   ```typescript
   // Line ~50
   const priority = (urgency * difficulty * gradeWeight) / daysUntilDue
   ```

2. **Prompt engineering:**
   ```typescript
   // Line ~100
   const systemPrompt = `You are an AI academic scheduler...`
   ```

3. **Time slot selection:**
   ```typescript
   // Line ~150
   const availableSlots = findAvailableSlots(...)
   ```

---

## Environment Setup

### Required Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# OpenAI Configuration (Optional for development)
OPENAI_API_KEY=sk-...

# Next.js Configuration (Optional)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Getting Supabase Credentials

1. Go to https://supabase.com
2. Create a new project
3. Navigate to **Settings** → **API**
4. Copy **Project URL** and **anon/public** key

### Getting OpenAI API Key

1. Go to https://platform.openai.com
2. Navigate to **API Keys**
3. Create new secret key
4. Copy key (starts with `sk-`)

### Database Setup

1. **Run migrations in Supabase SQL editor:**

   ```sql
   -- Create pilots table
   CREATE TABLE pilots (
     id UUID PRIMARY KEY REFERENCES auth.users(id),
     email TEXT NOT NULL,
     callsign TEXT NOT NULL,
     orbital_preference TEXT,
     created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Enable RLS
   ALTER TABLE pilots ENABLE ROW LEVEL SECURITY;

   -- Create policy
   CREATE POLICY "Users can manage own profile"
   ON pilots FOR ALL
   USING (auth.uid() = id);

   -- Repeat for missions, launch_windows, orbital_patterns...
   ```

2. **Verify tables created:**
   - Check Supabase **Table Editor**
   - Should see: pilots, missions, launch_windows, orbital_patterns

---

## Troubleshooting

### Common Issues

#### Issue: "Supabase client error: Invalid API key"

**Solution:**
- Check `.env.local` has correct `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Restart dev server after changing env vars
- Verify keys in Supabase dashboard

#### Issue: "OpenAI API error: Rate limit exceeded"

**Solution:**
- Check OpenAI account billing and usage limits
- Application falls back to rule-based scheduling if API fails
- Can develop without OpenAI key (uses mock mode)

#### Issue: "React key errors in mission list"

**Solution:**
- Ensure all list items have unique `key` prop
- Use `mission.id` (UUID) as key, not array index
- Example:
  ```typescript
  {missions.map(mission => (
    <MissionCard key={mission.id} mission={mission} />
  ))}
  ```

#### Issue: "User not authenticated" when accessing dashboard

**Solution:**
- Check if user is signed in: `const user = await getCurrentUser()`
- Verify Supabase session is valid
- Clear browser cookies and sign in again
- Check RLS policies are set correctly

#### Issue: "Module not found: Can't resolve '@/app/types'"

**Solution:**
- Verify `tsconfig.json` has path alias configured
- Restart TypeScript server in IDE
- Check file exists at `/app/types/index.ts`

### Debug Mode

**Enable verbose logging:**

```typescript
// app/lib/supabase.ts
const supabase = createClient({
  auth: {
    debug: true  // Logs auth events to console
  }
})
```

**Check Supabase logs:**
- Go to Supabase dashboard
- Navigate to **Logs** → **API Logs**
- Filter by error level

### Performance Issues

**Slow page loads:**
- Check if too many Supabase queries on initial load
- Use React.memo for expensive components
- Implement pagination for large lists

**Animation lag:**
- Reduce particle count in SpaceBackground component
- Use CSS transforms instead of position changes
- Check if too many Framer Motion animations running simultaneously

---

## Additional Resources

### Documentation

- **Next.js:** https://nextjs.org/docs
- **Supabase:** https://supabase.com/docs
- **OpenAI API:** https://platform.openai.com/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Framer Motion:** https://www.framer.com/motion

### Key Files to Review

When working on this project, familiarize yourself with these files first:

1. **`/app/types/index.ts`** - All TypeScript types
2. **`/app/lib/supabase.ts`** - Database interactions
3. **`/app/api/generate-schedule/route.ts`** - AI scheduling logic
4. **`/app/components/MissionCommand.tsx`** - Main dashboard UI
5. **`/app/dashboard/page.tsx`** - Dashboard page structure

### Design Decisions

**Why no global state management?**
- App is relatively simple (single-user, session-based)
- Supabase provides real-time updates if needed
- Custom hooks + local state is sufficient
- Easier to understand and debug

**Why Supabase over Firebase?**
- PostgreSQL (relational) better for structured data
- Built-in RLS for security
- SQL-based queries more powerful
- Open-source alternative

**Why GPT-4o-mini instead of GPT-4?**
- Faster response times for scheduling
- Lower cost per request
- Sufficient for structured task (JSON output)
- Can upgrade to GPT-4 if needed

---

## Quick Reference

### Common Commands

```bash
# Development
npm run dev          # Start dev server (localhost:3000)
npm run build        # Build for production
npm run start        # Run production build
npm run lint         # Run ESLint

# Git
git status           # Check current status
git add .            # Stage all changes
git commit -m "msg"  # Commit with message
git push             # Push to remote
git pull             # Pull latest changes

# Database (via Supabase dashboard)
# No CLI commands - use SQL editor in dashboard
```

### Color Palette

```typescript
// globals.css CSS variables
--spaceBlack: #0A0E1A;
--nebulaPurple: #6B46C1;
--thrustCyan: #06B6D4;
--white: #FFFFFF;
--starWhite: rgba(255, 255, 255, 0.8);
```

### Breakpoints (Tailwind)

```typescript
sm: 640px   // Mobile landscape
md: 768px   // Tablet
lg: 1024px  // Desktop
xl: 1280px  // Large desktop
2xl: 1536px // Extra large
```

---

## Version History

- **v0.1.0** (2025-11-14): Initial CLAUDE.md created
  - Comprehensive codebase documentation
  - Development workflow guidelines
  - Database schema reference
  - Component patterns established

---

**For questions or updates to this guide, please consult the repository maintainer.**
