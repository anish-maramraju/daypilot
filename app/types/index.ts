// ============================================================================
// COMPONENT TYPES
// ============================================================================

// GravityWell Component Types
export interface GravityWellProps {
  duration: number; // Duration in minutes
  onComplete?: () => void;
  onAbort?: () => void;
}

// Timer State
export interface TimerState {
  isRunning: boolean;
  isPaused: boolean;
  elapsedSeconds: number;
  remainingSeconds: number;
  progress: number; // 0-100
}

// Gravity Depth State
export interface GravityDepthState {
  level: number; // 1-10
  progressPercent: number;
}

// Audio Settings
export interface AudioSettings {
  enabled: boolean;
  volume: number; // 0-1
  ambientSoundUrl?: string;
}

// ============================================================================
// DATABASE TYPES (Re-exported from lib/supabase)
// ============================================================================

// Orbital Periods
export type OrbitalPeriod = 'dawn' | 'noon' | 'dusk' | 'night';

// Pilot (User Profile)
export interface Pilot {
  id: string;
  email: string;
  callsign: string;
  orbital_preference: OrbitalPeriod | null;
  created_at: string;
}

// Mission (Focus Session Record)
export interface Mission {
  id: string;
  pilot_id: string;
  launch_time: string;
  planned_duration: number;
  actual_duration: number | null;
  gravity_depth: number;
  mission_type: string;
  completed: boolean;
  created_at?: string;
}

// Launch Window (Scheduled Focus Time)
export interface LaunchWindow {
  id: string;
  pilot_id: string;
  start_time: string;
  end_time: string;
  gravity_potential: number;
  mission_type: string;
  recommended: boolean;
  created_at?: string;
}

// Orbital Pattern (AI-learned productivity pattern)
export interface OrbitalPattern {
  pilot_id: string;
  hour: number; // 0-23
  average_gravity: number;
  successful_launches: number;
  abort_rate: number;
  updated_at?: string;
}

// ============================================================================
// APP-LEVEL TYPES
// ============================================================================

// Focus Session (Local/In-Progress)
export interface FocusSession {
  id: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // minutes
  completed: boolean;
  gravityDepthReached: number;
  pauseCount: number;
  pauseDuration: number; // seconds
}

// Pilot Statistics
export interface PilotStats {
  totalMissions: number;
  completedMissions: number;
  totalFocusTime: number; // minutes
  averageGravityDepth: number;
  completionRate: number; // percentage
}

// Mission Types
export type MissionType = 
  | 'focus'
  | 'deep_work'
  | 'study'
  | 'creative'
  | 'meeting'
  | 'learning'
  | 'writing'
  | 'coding';

// Time of Day Helpers
export interface TimeOfDay {
  hour: number;
  period: OrbitalPeriod;
  label: string;
}

// Chart Data for Visualizations
export interface GravityChartData {
  hour: number;
  gravity: number;
  launches: number;
  label: string;
}

export interface MissionHistoryData {
  date: string;
  missions: number;
  focusTime: number;
  avgGravity: number;
}

