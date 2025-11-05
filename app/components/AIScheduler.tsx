'use client';

import { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import {
  Sparkles,
  Clock,
  Brain,
  GripVertical,
  AlertCircle,
  CheckCircle,
  Zap,
  Coffee,
  BookOpen,
  Loader2,
} from 'lucide-react';

// Types
interface Assignment {
  id: string;
  name: string;
  course: string;
  dueDate: Date;
  estimatedHours: number;
  type: 'problem_set' | 'essay' | 'reading' | 'project' | 'study';
  difficulty: 'easy' | 'medium' | 'hard';
}

interface DockingStation {
  name: string;
  start: string;
  end: string;
  type: 'class' | 'meal' | 'work' | 'other';
}

interface ScheduleBlock {
  id: string;
  assignmentId: string;
  assignmentName: string;
  course: string;
  startTime: string;
  endTime: string;
  duration: number; // minutes
  reasoning: string;
  aiConfidence: number; // 0-100
  blockType: 'focus' | 'buffer' | 'batch';
  color: string;
}

export default function AIScheduler() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [scheduleBlocks, setScheduleBlocks] = useState<ScheduleBlock[]>([]);
  const [showTimeline, setShowTimeline] = useState(false);

  // Sample data - in production, fetch from Supabase
  const [assignments] = useState<Assignment[]>([
    {
      id: '1',
      name: 'Calculus Problem Set 8',
      course: 'MATH 221',
      dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
      estimatedHours: 2.5,
      type: 'problem_set',
      difficulty: 'hard',
    },
    {
      id: '2',
      name: 'CS Algorithm Analysis',
      course: 'CS 374',
      dueDate: new Date(Date.now() + 36 * 60 * 60 * 1000),
      estimatedHours: 3,
      type: 'problem_set',
      difficulty: 'hard',
    },
    {
      id: '3',
      name: 'Philosophy Essay Draft',
      course: 'PHIL 101',
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      estimatedHours: 2,
      type: 'essay',
      difficulty: 'medium',
    },
    {
      id: '4',
      name: 'Biology Chapter 12-14',
      course: 'BIO 150',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      estimatedHours: 1.5,
      type: 'reading',
      difficulty: 'easy',
    },
  ]);

  const [dockingStations] = useState<DockingStation[]>([
    { name: 'Morning Class', start: '09:00', end: '10:30', type: 'class' },
    { name: 'Lunch Break', start: '12:00', end: '13:00', type: 'meal' },
    { name: 'Lab Section', start: '14:00', end: '16:00', type: 'class' },
    { name: 'Dinner', start: '18:00', end: '19:00', type: 'meal' },
  ]);

  const timeSlots = Array.from({ length: 16 }, (_, i) => {
    const hour = i + 8; // Start at 8 AM
    return `${hour.toString().padStart(2, '0')}:00`;
  });

  const generateSchedule = async () => {
    setIsGenerating(true);
    setShowTimeline(true);

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // In production, call your OpenAI API here:
    // const response = await fetch('/api/generate-schedule', {
    //   method: 'POST',
    //   body: JSON.stringify({
    //     assignments,
    //     schedule: dockingStations,
    //     preference: 'dawn',
    //     pastPerformance: { /* ... */ }
    //   })
    // })

    // Generate smart schedule
    const blocks: ScheduleBlock[] = [
      {
        id: '1',
        assignmentId: '1',
        assignmentName: 'Calculus Problem Set 8',
        course: 'MATH 221',
        startTime: '08:00',
        endTime: '09:00',
        duration: 60,
        reasoning: 'Scheduled calculus in early morning when you\'re sharpest. Hard problems require peak mental state.',
        aiConfidence: 94,
        blockType: 'focus',
        color: '#EF4444',
      },
      {
        id: '2',
        assignmentId: '1',
        assignmentName: 'Calculus Problem Set 8 (cont.)',
        course: 'MATH 221',
        startTime: '10:30',
        endTime: '12:00',
        duration: 90,
        reasoning: 'Continuing calculus after class break. Batching similar problem-solving work for efficiency.',
        aiConfidence: 91,
        blockType: 'focus',
        color: '#EF4444',
      },
      {
        id: '3',
        assignmentId: '4',
        assignmentName: 'Biology Chapter 12-14',
        course: 'BIO 150',
        startTime: '13:00',
        endTime: '14:00',
        duration: 60,
        reasoning: 'Light reading after lunch when energy dips. Low cognitive load task paired with post-meal period.',
        aiConfidence: 88,
        blockType: 'focus',
        color: '#F59E0B',
      },
      {
        id: '4',
        assignmentId: '2',
        assignmentName: 'CS Algorithm Analysis',
        course: 'CS 374',
        startTime: '16:00',
        endTime: '18:00',
        duration: 120,
        reasoning: 'Deep work block for algorithms. Batched with morning math for problem-solving momentum.',
        aiConfidence: 89,
        blockType: 'focus',
        color: '#EF4444',
      },
      {
        id: 'buffer-1',
        assignmentId: 'buffer',
        assignmentName: '⚡ Buffer Time',
        course: 'Overflow Protection',
        startTime: '18:00',
        endTime: '18:30',
        duration: 30,
        reasoning: 'Buffer for algorithm work running over. Complex tasks often need extra time.',
        aiConfidence: 85,
        blockType: 'buffer',
        color: '#6B46C1',
      },
      {
        id: '5',
        assignmentId: '3',
        assignmentName: 'Philosophy Essay Draft',
        course: 'PHIL 101',
        startTime: '19:00',
        endTime: '21:00',
        duration: 120,
        reasoning: 'Creative writing in evening when you\'re more relaxed. Essay work benefits from reflective state.',
        aiConfidence: 87,
        blockType: 'focus',
        color: '#10B981',
      },
    ];

    setScheduleBlocks(blocks);
    setIsGenerating(false);
  };

  const getBlockColor = (block: ScheduleBlock) => {
    if (block.blockType === 'buffer') return '#6B46C1';
    return block.color;
  };

  const getTimePosition = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    const totalMinutes = (hours - 8) * 60 + minutes;
    return (totalMinutes / (15 * 60)) * 100; // 8am to 11pm = 15 hours
  };

  const getBlockHeight = (duration: number) => {
    return (duration / (15 * 60)) * 100;
  };

  const isDockingStation = (time: string) => {
    return dockingStations.some((station) => {
      const stationStart = station.start;
      const stationEnd = station.end;
      return time >= stationStart && time < stationEnd;
    });
  };

  const getDockingStationAtTime = (time: string) => {
    return dockingStations.find((station) => {
      const stationStart = station.start;
      const stationEnd = station.end;
      return time >= stationStart && time < stationEnd;
    });
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Brain className="w-10 h-10 text-[#06B6D4]" />
            <div>
              <h1 className="text-4xl font-bold text-white">AI Flight Planner</h1>
              <p className="text-white/60">
                Smart scheduling that figures out when to work on what
              </p>
            </div>
          </div>

          {/* Assignment Summary */}
          <div className="glass-panel p-4 rounded-xl mb-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-white/60 text-sm mb-1">Total Assignments</div>
                <div className="text-2xl font-bold text-white">{assignments.length}</div>
              </div>
              <div>
                <div className="text-white/60 text-sm mb-1">Total Work Hours</div>
                <div className="text-2xl font-bold text-[#06B6D4]">
                  {assignments.reduce((sum, a) => sum + a.estimatedHours, 0)}h
                </div>
              </div>
              <div>
                <div className="text-white/60 text-sm mb-1">Fixed Commitments</div>
                <div className="text-2xl font-bold text-[#6B46C1]">
                  {dockingStations.length}
                </div>
              </div>
              <div>
                <div className="text-white/60 text-sm mb-1">Available Hours</div>
                <div className="text-2xl font-bold text-[#10B981]">9.5h</div>
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <motion.button
            onClick={generateSchedule}
            disabled={isGenerating}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-6 rounded-2xl font-bold text-xl text-white flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#06B6D4]/30"
            style={{
              background: 'linear-gradient(135deg, #06B6D4 0%, #6B46C1 100%)',
            }}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                AI CALCULATING OPTIMAL TRAJECTORY...
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6" />
                GENERATE TODAY'S FLIGHT PLAN
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Timeline View */}
        {showTimeline && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Clock className="w-6 h-6 text-[#06B6D4]" />
                Today's Flight Plan
              </h2>
              <div className="flex items-center gap-2 text-sm text-white/60">
                <GripVertical className="w-4 h-4" />
                Drag to reschedule
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4">
              {/* Time Column */}
              <div className="col-span-1">
                {timeSlots.map((time) => (
                  <div
                    key={time}
                    className="h-16 flex items-start justify-end pr-2 text-white/40 text-sm font-mono"
                  >
                    {time}
                  </div>
                ))}
              </div>

              {/* Schedule Column */}
              <div className="col-span-11 relative">
                {/* Hour Lines */}
                {timeSlots.map((time, i) => (
                  <div
                    key={time}
                    className="h-16 border-t border-white/10"
                    style={{ position: 'relative' }}
                  >
                    {/* Docking Stations */}
                    {isDockingStation(time) && (
                      <div className="absolute inset-0 bg-white/5 border-l-4 border-[#F59E0B] flex items-center px-3">
                        <Coffee className="w-4 h-4 text-[#F59E0B] mr-2" />
                        <span className="text-white/60 text-sm">
                          {getDockingStationAtTime(time)?.name}
                        </span>
                      </div>
                    )}
                  </div>
                ))}

                {/* Schedule Blocks */}
                <Reorder.Group
                  axis="y"
                  values={scheduleBlocks}
                  onReorder={setScheduleBlocks}
                  className="absolute inset-0"
                >
                  {scheduleBlocks.map((block) => {
                    const topPosition = getTimePosition(block.startTime);
                    const height = getBlockHeight(block.duration);

                    return (
                      <Reorder.Item
                        key={block.id}
                        value={block}
                        className="absolute left-0 right-0 px-2"
                        style={{
                          top: `${topPosition}%`,
                          height: `${height}%`,
                        }}
                      >
                        <motion.div
                          whileHover={{ scale: 1.02, zIndex: 50 }}
                          className="h-full rounded-xl p-4 cursor-grab active:cursor-grabbing border-2 shadow-lg"
                          style={{
                            backgroundColor: `${getBlockColor(block)}20`,
                            borderColor: getBlockColor(block),
                          }}
                        >
                          <div className="flex items-start gap-3 h-full">
                            <GripVertical className="w-4 h-4 text-white/40 flex-shrink-0 mt-1" />
                            
                            <div className="flex-1 min-w-0">
                              {/* Header */}
                              <div className="flex items-center gap-2 mb-2">
                                <span
                                  className="text-xs font-semibold px-2 py-1 rounded-full"
                                  style={{
                                    backgroundColor: `${getBlockColor(block)}40`,
                                    color: getBlockColor(block),
                                  }}
                                >
                                  {block.course}
                                </span>
                                {block.blockType === 'buffer' && (
                                  <Zap className="w-3 h-3 text-[#6B46C1]" />
                                )}
                              </div>

                              {/* Assignment Name */}
                              <h3 className="text-white font-semibold mb-2 truncate">
                                {block.assignmentName}
                              </h3>

                              {/* Time & Duration */}
                              <div className="flex items-center gap-3 text-sm text-white/60 mb-2">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {block.startTime} - {block.endTime}
                                </span>
                                <span>({block.duration} min)</span>
                              </div>

                              {/* AI Reasoning */}
                              <div
                                className="text-xs rounded-lg p-2 mb-2"
                                style={{
                                  backgroundColor: `${getBlockColor(block)}10`,
                                  border: `1px solid ${getBlockColor(block)}20`,
                                }}
                              >
                                <div className="flex items-start gap-2">
                                  <Brain className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: getBlockColor(block) }} />
                                  <p className="text-white/80 italic line-clamp-2">
                                    {block.reasoning}
                                  </p>
                                </div>
                              </div>

                              {/* Confidence Score */}
                              <div className="flex items-center gap-2">
                                <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                  <motion.div
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: getBlockColor(block) }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${block.aiConfidence}%` }}
                                    transition={{ duration: 1, delay: 0.2 }}
                                  />
                                </div>
                                <span className="text-xs font-semibold text-white/60">
                                  {block.aiConfidence}% confidence
                                </span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </Reorder.Item>
                    );
                  })}
                </Reorder.Group>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-[#EF4444]" />
                    <span className="text-sm text-white/60">High Priority</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-[#F59E0B]" />
                    <span className="text-sm text-white/60">Medium Priority</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-[#10B981]" />
                    <span className="text-sm text-white/60">Lower Priority</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-[#6B46C1]" />
                    <span className="text-sm text-white/60">Buffer Time</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-[#06B6D4]" />
                  <span className="text-white/60">
                    Schedule optimized by AI based on difficulty, urgency, and your energy patterns
                  </span>
                </div>
              </div>
            </div>

            {/* Key Insights */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#06B6D4]/10 rounded-xl p-4 border border-[#06B6D4]/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-[#06B6D4]" />
                  <span className="text-white font-semibold">Smart Batching</span>
                </div>
                <p className="text-sm text-white/60">
                  Grouped similar work (problem sets, reading) for cognitive efficiency
                </p>
              </div>
              <div className="bg-[#6B46C1]/10 rounded-xl p-4 border border-[#6B46C1]/20">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-[#6B46C1]" />
                  <span className="text-white font-semibold">Buffer Protection</span>
                </div>
                <p className="text-sm text-white/60">
                  Added 30 min buffer after complex tasks that often run over
                </p>
              </div>
              <div className="bg-[#10B981]/10 rounded-xl p-4 border border-[#10B981]/20">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-5 h-5 text-[#10B981]" />
                  <span className="text-white font-semibold">Energy Matching</span>
                </div>
                <p className="text-sm text-white/60">
                  Scheduled hardest work during your peak mental hours (8-10am)
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Styles */}
      <style jsx>{`
        .glass-panel {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
}

