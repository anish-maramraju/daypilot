'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  Clock,
  Target,
  TrendingUp,
  Zap,
  Plus,
  Calendar,
  BookOpen,
  CheckCircle2,
  Sparkles,
  Radio,
} from 'lucide-react';

// Types
interface Assignment {
  id: string;
  name: string;
  course: string;
  dueDate: Date;
  estimatedHours: number;
  priority: 'critical' | 'high' | 'medium' | 'low';
  completed: boolean;
}

interface ScheduleBlock {
  id: string;
  assignmentId: string;
  assignmentName: string;
  course: string;
  startTime: string;
  endTime: string;
  reasoning: string;
  gravityPotential: number;
}

interface MissionStats {
  completedThisWeek: number;
  totalThisWeek: number;
  hoursSaved: number;
  onTimeRate: number;
}

export default function MissionCommand() {
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: '1',
      name: 'Physics Problem Set #7',
      course: 'PHYS 201',
      dueDate: new Date(Date.now() + 18 * 60 * 60 * 1000), // 18 hours
      estimatedHours: 3,
      priority: 'critical',
      completed: false,
    },
    {
      id: '2',
      name: 'CS Data Structures Project',
      course: 'CS 225',
      dueDate: new Date(Date.now() + 36 * 60 * 60 * 1000), // 36 hours
      estimatedHours: 5,
      priority: 'critical',
      completed: false,
    },
    {
      id: '3',
      name: 'History Essay Draft',
      course: 'HIST 150',
      dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days
      estimatedHours: 4,
      priority: 'high',
      completed: false,
    },
  ]);

  const [todaySchedule, setTodaySchedule] = useState<ScheduleBlock[]>([
    {
      id: '1',
      assignmentId: '1',
      assignmentName: 'Physics Problem Set #7',
      course: 'PHYS 201',
      startTime: '09:00',
      endTime: '11:00',
      reasoning: 'High urgency + peak morning focus period matches your historical performance',
      gravityPotential: 9,
    },
    {
      id: '2',
      assignmentId: '2',
      assignmentName: 'CS Data Structures Project',
      course: 'CS 225',
      startTime: '14:00',
      endTime: '17:00',
      reasoning: 'Afternoon deep work session for complex problem-solving after lunch energy dip',
      gravityPotential: 8,
    },
    {
      id: '3',
      assignmentId: '3',
      assignmentName: 'History Essay Draft',
      course: 'HIST 150',
      startTime: '19:00',
      endTime: '21:00',
      reasoning: 'Evening creative work aligns with lower urgency and your writing preference',
      gravityPotential: 7,
    },
  ]);

  const [stats] = useState<MissionStats>({
    completedThisWeek: 7,
    totalThisWeek: 10,
    hoursSaved: 12,
    onTimeRate: 94,
  });

  const [showAddAssignment, setShowAddAssignment] = useState(false);

  // Get urgent assignments (due in next 48 hours)
  const urgentAssignments = assignments
    .filter((a) => !a.completed && a.dueDate.getTime() - Date.now() < 48 * 60 * 60 * 1000)
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());

  const getUrgencyColor = (dueDate: Date) => {
    const hoursUntilDue = (dueDate.getTime() - Date.now()) / (1000 * 60 * 60);
    if (hoursUntilDue < 24) return { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', glow: 'shadow-red-500/20' };
    if (hoursUntilDue < 72) return { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400', glow: 'shadow-orange-500/20' };
    if (hoursUntilDue < 168) return { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400', glow: 'shadow-yellow-500/20' };
    return { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-400', glow: 'shadow-green-500/20' };
  };

  const formatTimeUntil = (date: Date) => {
    const hours = Math.floor((date.getTime() - Date.now()) / (1000 * 60 * 60));
    const minutes = Math.floor(((date.getTime() - Date.now()) / (1000 * 60)) % 60);
    
    if (hours < 1) return `${minutes}m`;
    if (hours < 24) return `${hours}h ${minutes}m`;
    const days = Math.floor(hours / 24);
    return `${days}d ${hours % 24}h`;
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">
                Mission Command
              </h1>
              <p className="text-white/60 text-sm">Your AI-scheduled day at a glance</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#06B6D4]/10 border border-[#06B6D4]/30">
              <Sparkles className="w-4 h-4 text-[#06B6D4]" />
              <span className="text-[#06B6D4] font-medium text-sm">AI Active</span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Incoming Threats */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <div className="glass-panel p-6 rounded-xl">
                <div className="flex items-center gap-2 mb-5">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  <h2 className="text-xl font-bold text-white">
                    Urgent Deadlines
                  </h2>
                  {urgentAssignments.length > 0 && (
                    <span className="text-xs text-red-400 bg-red-400/10 px-2 py-0.5 rounded-full">
                      {urgentAssignments.length}
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  {urgentAssignments.length === 0 ? (
                    <div className="text-center py-12 text-white/40">
                      <CheckCircle2 className="w-10 h-10 mx-auto mb-3 text-green-400" />
                      <p className="text-sm">All clear! No urgent deadlines.</p>
                    </div>
                  ) : (
                    urgentAssignments.map((assignment, index) => {
                      const colors = getUrgencyColor(assignment.dueDate);
                      return (
                        <motion.div
                          key={assignment.id}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.1 * index }}
                          className={`${colors.bg} ${colors.border} border rounded-lg p-4`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <span className={`text-xs font-medium ${colors.text} px-2 py-0.5 rounded-full bg-white/10 inline-block mb-2`}>
                                {assignment.course}
                              </span>
                              <h3 className="text-white font-medium mb-1 truncate">
                                {assignment.name}
                              </h3>
                              <div className="flex items-center gap-1 text-xs text-white/60">
                                <Clock className="w-3 h-3" />
                                {assignment.estimatedHours}h
                              </div>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <div className={`text-xl font-bold ${colors.text}`}>
                                {formatTimeUntil(assignment.dueDate)}
                              </div>
                              <div className="text-xs text-white/40">
                                remaining
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })
                  )}
                </div>
              </div>
            </motion.div>

            {/* Today's Mission Plan */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="glass-panel p-6 rounded-xl">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#06B6D4]" />
                    <h2 className="text-xl font-bold text-white">
                      Today's Schedule
                    </h2>
                  </div>
                  <button className="text-xs text-[#06B6D4] hover:text-[#06B6D4]/80 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Regenerate
                  </button>
                </div>

                <div className="space-y-3">
                  {todaySchedule.map((block, index) => (
                    <motion.div
                      key={block.id}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.1 * index }}
                      className="bg-white/5 rounded-lg p-4 border border-white/10 hover:border-[#06B6D4]/50 transition-all cursor-pointer group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-center min-w-[70px]">
                          <div className="text-[#06B6D4] font-semibold">
                            {block.startTime}
                          </div>
                          <div className="text-white/30 text-xs">—</div>
                          <div className="text-[#06B6D4] font-semibold">
                            {block.endTime}
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-medium text-[#8B5CF6] px-2 py-0.5 rounded bg-[#8B5CF6]/10">
                              {block.course}
                            </span>
                          </div>
                          <h3 className="text-white font-medium mb-2 group-hover:text-[#06B6D4] transition-colors">
                            {block.assignmentName}
                          </h3>
                          <div className="flex items-start gap-2 bg-[#06B6D4]/5 rounded-lg p-2 border border-[#06B6D4]/10">
                            <Sparkles className="w-3 h-3 text-[#06B6D4] mt-0.5 flex-shrink-0" />
                            <p className="text-xs text-white/70">
                              {block.reasoning}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-5 text-center">
                  <p className="text-white/40 text-xs">
                    Optimized based on your patterns & deadlines
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Sidebar - Mission Stats */}
          <div className="space-y-8">
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="glass-panel p-6 rounded-xl"
            >
              <div className="flex items-center gap-2 mb-5">
                <TrendingUp className="w-5 h-5 text-[#06B6D4]" />
                <h2 className="text-xl font-bold text-white">Your Stats</h2>
              </div>

              <div className="space-y-5">
                {/* Completed This Week */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/60 text-sm">This Week</span>
                    <span className="text-white font-semibold text-sm">
                      {stats.completedThisWeek}/{stats.totalThisWeek}
                    </span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6]"
                      initial={{ width: 0 }}
                      animate={{ width: `${(stats.completedThisWeek / stats.totalThisWeek) * 100}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>

                {/* Hours Saved */}
                <div className="bg-gradient-to-br from-[#06B6D4]/10 to-[#06B6D4]/5 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-[#06B6D4]" />
                    <span className="text-white/60 text-xs">Time Saved</span>
                  </div>
                  <div className="text-2xl font-bold text-[#06B6D4]">
                    {stats.hoursSaved}h
                  </div>
                  <p className="text-xs text-white/40 mt-1">
                    by AI this semester
                  </p>
                </div>

                {/* On-Time Rate */}
                <div className="bg-gradient-to-br from-[#10B981]/10 to-[#10B981]/5 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span className="text-white/60 text-xs">Success Rate</span>
                  </div>
                  <div className="text-2xl font-bold text-[#10B981]">
                    {stats.onTimeRate}%
                  </div>
                  <p className="text-xs text-white/40 mt-1">
                    completed on time
                  </p>
                </div>

                {/* Quick Actions */}
                <div className="pt-4 border-t border-white/10">
                  <h3 className="text-white/60 text-xs font-medium mb-2">
                    Quick Links
                  </h3>
                  <div className="space-y-1">
                    <button className="w-full flex items-center gap-2 text-left px-2 py-1.5 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors text-sm">
                      <Calendar className="w-3 h-3" />
                      <span className="text-xs">Full Calendar</span>
                    </button>
                    <button className="w-full flex items-center gap-2 text-left px-2 py-1.5 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors text-sm">
                      <BookOpen className="w-3 h-3" />
                      <span className="text-xs">All Assignments</span>
                    </button>
                    <button className="w-full flex items-center gap-2 text-left px-2 py-1.5 rounded-lg hover:bg-white/5 text-white/70 hover:text-white transition-colors text-sm">
                      <Sparkles className="w-3 h-3" />
                      <span className="text-xs">AI Insights</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

      </div>

      {/* Styles */}
      <style jsx>{`
        .glass-panel {
          background: rgba(10, 14, 26, 0.6);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
      `}</style>
    </div>
  );
}

