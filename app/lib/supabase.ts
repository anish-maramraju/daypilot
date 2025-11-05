// app/lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Auth functions
export const signUp = async (email: string, password: string, callsign: string) => {
  // Sign up the user first
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  })

  if (authError) throw authError

  // Create pilot profile with the auth user's ID
  if (authData.user) {
    const { error: profileError } = await supabase
      .from('pilots')
      .insert({
        id: authData.user.id,  // Set id to auth user's ID for RLS policies
        email,
        callsign,
        orbital_preference: 'dawn'
      })

    if (profileError) {
      console.error('Profile creation error:', profileError)
      console.error('Error details:', JSON.stringify(profileError, null, 2))
      throw profileError
    }
  }

  return authData
}

export const signIn = async (email: string, password: string) => {
  return await supabase.auth.signInWithPassword({ email, password })
}

export const signOut = async () => {
  return await supabase.auth.signOut()
}

// Assignment functions
export const addAssignment = async (assignment: {
  pilot_id: string
  course_name: string
  title: string
  due_date: string
  estimated_hours: number
  assignment_type: string
  difficulty_level: number
}) => {
  return await supabase.from('assignments').insert(assignment).select().single()
}

export const getUpcomingAssignments = async (pilotId: string) => {
  return await supabase
    .from('assignments')
    .select('*')
    .eq('pilot_id', pilotId)
    .in('status', ['not_started', 'in_progress'])
    .order('due_date', { ascending: true })
}

export const generateSchedule = async (pilotId: string, date: Date) => {
  // Get assignments
  const { data: assignments } = await getUpcomingAssignments(pilotId)
  
  // Get user's class schedule
  const { data: classes } = await supabase
    .from('docking_stations')
    .select('*')
    .eq('pilot_id', pilotId)
  
  // Get user's time patterns (how accurate their estimates are)
  const { data: patterns } = await supabase
    .from('time_patterns')
    .select('*')
    .eq('pilot_id', pilotId)
  
  // Call AI API to generate schedule
  const response = await fetch('/api/generate-schedule', {
    method: 'POST',
    body: JSON.stringify({ assignments, classes, patterns, date })
  })
  
  return await response.json()
}

export const updateTimePattern = async (
  pilotId: string,
  assignmentType: string,
  estimated: number,
  actual: number
) => {
  // This learns from user's actual time vs estimates
  const { data: existing } = await supabase
    .from('time_patterns')
    .select('*')
    .eq('pilot_id', pilotId)
    .eq('assignment_type', assignmentType)
    .single()
  
  if (existing) {
    // Update running average
    const newSampleSize = existing.sample_size + 1
    const newActualAvg = (existing.actual_duration * existing.sample_size + actual) / newSampleSize
    const newEstimatedAvg = (existing.estimated_duration * existing.sample_size + estimated) / newSampleSize
    
    return await supabase
      .from('time_patterns')
      .update({
        actual_duration: newActualAvg,
        estimated_duration: newEstimatedAvg,
        accuracy_ratio: newActualAvg / newEstimatedAvg,
        sample_size: newSampleSize
      })
      .eq('id', existing.id)
  } else {
    // Create new pattern
    return await supabase
      .from('time_patterns')
      .insert({
        pilot_id: pilotId,
        assignment_type: assignmentType,
        estimated_duration: estimated,
        actual_duration: actual,
        accuracy_ratio: actual / estimated
      })
  }
}

// Mission functions (keeping for backward compatibility with GravityWell)
export const createMission = async (mission: {
  pilot_id: string
  planned_duration: number
  mission_type: 'deep_space' | 'orbit' | 'quick_burn'
  gravity_depth: number
}) => {
  return await supabase
    .from('missions')
    .insert(mission)
    .select()
    .single()
}

export const completeMission = async (
  missionId: string,
  actualDuration: number
) => {
  return await supabase
    .from('missions')
    .update({
      completed: true,
      actual_duration: actualDuration
    })
    .eq('id', missionId)
}

// Get today's launch windows
export const getTodayLaunchWindows = async (pilotId: string) => {
  const today = new Date().toISOString().split('T')[0]

  return await supabase
    .from('launch_windows')
    .select('*')
    .eq('pilot_id', pilotId)
    .eq('date', today)
    .order('start_time')
}

// Get pilot stats
export const getPilotStats = async (pilotId: string) => {
  const { data: pilot } = await supabase
    .from('pilots')
    .select('total_missions, total_flight_hours')
    .eq('id', pilotId)
    .single()

  const { data: recentMissions } = await supabase
    .from('missions')
    .select('*')
    .eq('pilot_id', pilotId)
    .order('launch_time', { ascending: false })
    .limit(10)

  return { pilot, recentMissions }
}
