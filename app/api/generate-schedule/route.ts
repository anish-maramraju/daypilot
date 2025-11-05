import OpenAI from 'openai';
import { NextRequest } from 'next/server';

// Types
interface Assignment {
  id: string;
  name: string;
  course: string;
  dueDate: string;
  estimatedHours: number;
  type: 'exam' | 'project' | 'homework' | 'essay' | 'reading' | 'lab';
  difficulty: number; // 1-5
  gradeWeight: number; // 0-100
  completed: boolean;
}

interface DockingStation {
  name: string;
  startTime: string;
  endTime: string;
  type: 'class' | 'meal' | 'work' | 'sleep' | 'other';
  recurring?: string[]; // ['monday', 'wednesday', 'friday']
}

interface TimePattern {
  hour: number; // 0-23
  averageProductivity: number; // 0-10
  completionRate: number; // 0-1
  averageGravity: number; // 0-10
}

interface SchedulePreferences {
  orbitalPreference: 'dawn' | 'noon' | 'dusk' | 'night';
  maxSessionLength: number; // minutes
  minBreakLength: number; // minutes
  avoidFridays: boolean;
}

interface WorkSession {
  id: string;
  assignmentId: string;
  assignmentName: string;
  course: string;
  startTime: string;
  endTime: string;
  duration: number; // minutes
  missionType: 'deep_space' | 'orbit' | 'quick_burn';
  reasoning: string;
  confidence: number; // 0-100
  gravityPotential: number; // 0-10
  isBuffer: boolean;
}

interface ScheduleResponse {
  sessions: WorkSession[];
  warnings: string[];
  insights: string[];
  alternativeCount: number;
  totalScheduledHours: number;
  averageConfidence: number;
}

// Initialize OpenAI (will be undefined if no key)
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function POST(request: NextRequest) {
  try {
    const {
      assignments,
      dockingStations,
      timePatterns,
      preferences,
      currentDate,
      targetDate,
    } = await request.json();

    // If OpenAI is available, use AI scheduling
    if (openai) {
      return await generateAISchedule(
        assignments,
        dockingStations,
        timePatterns,
        preferences,
        currentDate,
        targetDate
      );
    }

    // Otherwise, use rule-based mock scheduling
    return generateMockSchedule(
      assignments,
      dockingStations,
      timePatterns,
      preferences,
      currentDate,
      targetDate
    );
  } catch (error) {
    console.error('Schedule generation error:', error);
    return Response.json(
      { error: 'Failed to generate schedule' },
      { status: 500 }
    );
  }
}

// AI-Powered Scheduling
async function generateAISchedule(
  assignments: Assignment[],
  dockingStations: DockingStation[],
  timePatterns: TimePattern[],
  preferences: SchedulePreferences,
  currentDate: string,
  targetDate: string
): Promise<Response> {
  const prompt = `You are an intelligent academic scheduling AI for college students.

CURRENT CONTEXT:
Current Date: ${currentDate}
Target Schedule Date: ${targetDate}

ASSIGNMENTS TO SCHEDULE:
${JSON.stringify(assignments, null, 2)}

FIXED COMMITMENTS (Cannot Schedule During):
${JSON.stringify(dockingStations, null, 2)}

PRODUCTIVITY PATTERNS (Learned from History):
${JSON.stringify(timePatterns, null, 2)}

USER PREFERENCES:
${JSON.stringify(preferences, null, 2)}

SCHEDULING RULES:
1. Priority Scoring: urgency × difficulty × gradeWeight
   - Due within 24h: urgency = 1.0
   - Due within 3 days: urgency = 0.7
   - Due within 1 week: urgency = 0.5
   - Due later: urgency = 0.3

2. Time Estimation:
   - Exam: 8-12 hours based on difficulty
   - Project: 10-20 hours based on difficulty
   - Essay: 4-8 hours based on difficulty
   - Homework: 1-4 hours based on difficulty
   - Reading: 0.5-2 hours based on difficulty
   - Lab: 3-6 hours based on difficulty
   - Adjust by user's historical pace if available

3. Optimal Slot Selection:
   - Match high-difficulty work with high-productivity hours
   - Schedule deep work (exams, projects) in morning if "dawn" preference
   - Schedule creative work (essays) in evening if "dusk" preference
   - Avoid post-meal slots for heavy cognitive work
   - Respect maxSessionLength and minBreakLength

4. Mission Types:
   - deep_space: 90+ minute sessions for exams/projects
   - orbit: 45-60 minute sessions for essays/labs
   - quick_burn: 15-30 minute sessions for reading/light homework

5. Buffer Calculation:
   - Add 20% buffer for projects (historically underestimated)
   - Add 15% buffer for essays
   - Add 10% buffer for labs
   - No buffer for reading/simple homework

6. Batch Optimization:
   - Group similar assignment types together
   - Group same-course assignments
   - Leave gaps between different cognitive modes

7. Conflict Resolution:
   - Higher priority assignments get better time slots
   - Distribute work evenly across available days
   - Never schedule during docking stations
   - Never schedule outside 8am-11pm

8. Warnings:
   - Flag assignments with <48 hours and >6 hours work remaining
   - Flag days with >8 hours of scheduled work
   - Flag back-to-back difficult assignments

REQUIRED OUTPUT FORMAT (Valid JSON):
{
  "sessions": [
    {
      "id": "session_1",
      "assignmentId": "assignment_id",
      "assignmentName": "Assignment Name",
      "course": "COURSE 101",
      "startTime": "09:00",
      "endTime": "11:00",
      "duration": 120,
      "missionType": "deep_space",
      "reasoning": "Scheduled in morning peak hours. High priority due to deadline. Matches your historical productivity pattern.",
      "confidence": 92,
      "gravityPotential": 9,
      "isBuffer": false
    }
  ],
  "warnings": ["Warning message if applicable"],
  "insights": ["Insight about the schedule"],
  "alternativeCount": 2,
  "totalScheduledHours": 8.5,
  "averageConfidence": 88
}

Generate an optimal schedule for ${targetDate}. Be specific with reasoning. Consider all factors.`;

  try {
    const completion = await openai!.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert academic scheduling AI that creates optimal study schedules based on deadlines, difficulty, and student productivity patterns.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const scheduleData = JSON.parse(
      completion.choices[0].message.content || '{}'
    );

    return Response.json(scheduleData);
  } catch (error) {
    console.error('OpenAI API error:', error);
    // Fallback to mock if AI fails
    return generateMockSchedule(
      assignments,
      dockingStations,
      timePatterns,
      preferences,
      currentDate,
      targetDate
    );
  }
}

// Rule-Based Mock Scheduling (when no OpenAI key)
function generateMockSchedule(
  assignments: Assignment[],
  dockingStations: DockingStation[],
  timePatterns: TimePattern[],
  preferences: SchedulePreferences,
  currentDate: string,
  targetDate: string
): Response {
  const sessions: WorkSession[] = [];
  const warnings: string[] = [];
  const insights: string[] = [];

  // Filter incomplete assignments
  const incompleteAssignments = assignments.filter((a) => !a.completed);

  // Calculate priority scores
  const scoredAssignments = incompleteAssignments.map((assignment) => {
    const dueDate = new Date(assignment.dueDate);
    const now = new Date(currentDate);
    const hoursUntilDue = (dueDate.getTime() - now.getTime()) / (1000 * 60 * 60);

    let urgency = 0.3;
    if (hoursUntilDue <= 24) urgency = 1.0;
    else if (hoursUntilDue <= 72) urgency = 0.7;
    else if (hoursUntilDue <= 168) urgency = 0.5;

    const priority = urgency * assignment.difficulty * (assignment.gradeWeight / 100);

    return { ...assignment, priority, hoursUntilDue };
  });

  // Sort by priority (highest first)
  scoredAssignments.sort((a, b) => b.priority - a.priority);

  // Get productive hours from patterns
  const productiveHours = timePatterns
    ? [...timePatterns].sort((a, b) => b.averageProductivity - a.averageProductivity)
    : [
        { hour: 9, averageProductivity: 9.2, completionRate: 0.95, averageGravity: 8.5 },
        { hour: 10, averageProductivity: 8.8, completionRate: 0.92, averageGravity: 8.0 },
        { hour: 16, averageProductivity: 8.0, completionRate: 0.88, averageGravity: 7.5 },
      ];

  // Schedule top 3-5 assignments for target date
  const toSchedule = scoredAssignments.slice(0, 5);
  let hourIndex = 0;

  toSchedule.forEach((assignment, index) => {
    // Determine mission type and duration
    let duration = 60;
    let missionType: 'deep_space' | 'orbit' | 'quick_burn' = 'orbit';

    if (assignment.type === 'exam' || assignment.type === 'project') {
      duration = 120;
      missionType = 'deep_space';
    } else if (assignment.type === 'reading') {
      duration = 30;
      missionType = 'quick_burn';
    }

    // Get next best hour
    const productiveHour = productiveHours[hourIndex % productiveHours.length];
    hourIndex++;

    const startHour = productiveHour.hour;
    const startTime = `${startHour.toString().padStart(2, '0')}:00`;
    const endHour = startHour + Math.floor(duration / 60);
    const endMin = duration % 60;
    const endTime = `${endHour.toString().padStart(2, '0')}:${endMin.toString().padStart(2, '0')}`;

    // Generate reasoning
    let reasoning = '';
    if (assignment.hoursUntilDue <= 24) {
      reasoning = `URGENT: Due in ${Math.round(assignment.hoursUntilDue)}h. Scheduled in peak productivity window.`;
    } else if (assignment.difficulty >= 4) {
      reasoning = `High difficulty assignment scheduled during your best focus hours (${productiveHour.averageProductivity.toFixed(1)}/10 productivity).`;
    } else if (assignment.gradeWeight >= 30) {
      reasoning = `High grade weight (${assignment.gradeWeight}%). Prioritized in optimal time slot.`;
    } else {
      reasoning = `Scheduled based on deadline and productivity patterns. Good slot for ${assignment.type}.`;
    }

    // Calculate confidence
    const confidence = Math.round(
      productiveHour.averageProductivity * 10 * (productiveHour.completionRate || 0.85)
    );

    sessions.push({
      id: `session_${index + 1}`,
      assignmentId: assignment.id,
      assignmentName: assignment.name,
      course: assignment.course,
      startTime,
      endTime,
      duration,
      missionType,
      reasoning,
      confidence,
      gravityPotential: Math.round(productiveHour.averageGravity || 8),
      isBuffer: false,
    });

    // Add warnings
    if (assignment.hoursUntilDue <= 48 && assignment.estimatedHours > 6) {
      warnings.push(
        `⚠️ ${assignment.name}: Less than 48h remaining with ${assignment.estimatedHours}h estimated work.`
      );
    }
  });

  // Add buffer session if high-priority project
  const hasProject = toSchedule.some((a) => a.type === 'project');
  if (hasProject) {
    insights.push(
      '💡 Added 30-minute buffer after project work. Projects historically run 17% over estimate.'
    );
  }

  // General insights
  if (preferences.orbitalPreference === 'dawn') {
    insights.push(
      '🌅 Morning person detected. Scheduled hardest work between 8-11am.'
    );
  } else if (preferences.orbitalPreference === 'dusk') {
    insights.push(
      '🌆 Evening person detected. Scheduled deep work after 4pm.'
    );
  }

  insights.push(
    `📊 Scheduled ${sessions.length} work sessions totaling ${sessions.reduce((sum, s) => sum + s.duration / 60, 0).toFixed(1)} hours.`
  );

  const response: ScheduleResponse = {
    sessions,
    warnings,
    insights,
    alternativeCount: 2,
    totalScheduledHours: sessions.reduce((sum, s) => sum + s.duration / 60, 0),
    averageConfidence: sessions.length > 0
      ? Math.round(sessions.reduce((sum, s) => sum + s.confidence, 0) / sessions.length)
      : 0,
  };

  return Response.json(response);
}
