'use client';

import { useState } from 'react';
import { motion, Reorder, AnimatePresence } from 'framer-motion';
import {
  Clock,
  AlertTriangle,
  X,
  Play,
  Pause,
  RotateCcw,
  Zap,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Brain,
  Sparkles,
  GripVertical,
  Calendar,
  Loader2,
  PartyPopper,
} from 'lucide-react';

interface ScheduleBlock {
  id: string;
  assignmentName: string;
  course: string;
  startTime: string;
  endTime: string;
  duration: number;
  status: 'upcoming' | 'current' | 'completed' | 'delayed' | 'skipped';
  isOriginal?: boolean;
  wasRescheduled?: boolean;
  originalStartTime?: string;
}

interface RescheduleEvent {
  timestamp: Date;
  type: 'delay' | 'skip' | 'compress' | 'free_time' | 'manual_move';
  affectedBlocks: number;
  reasoning: string;
}

export default function AdaptiveSchedule() {
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [mode, setMode] = useState<'normal' | 'behind' | 'ahead'>('normal');
  const [showOriginal, setShowOriginal] = useState(true);
  
  const [scheduleBlocks, setScheduleBlocks] = useState<ScheduleBlock[]>([
    {
      id: '1',
      assignmentName: 'Calculus Problem Set 8',
      course: 'MATH 221',
      startTime: '09:00',
      endTime: '11:00',
      duration: 120,
      status: 'current',
    },
    {
      id: '2',
      assignmentName: 'CS Algorithm Analysis',
      course: 'CS 374',
      startTime: '13:00',
      endTime: '15:30',
      duration: 150,
      status: 'upcoming',
    },
    {
      id: '3',
      assignmentName: 'Biology Reading',
      course: 'BIO 150',
      startTime: '16:00',
      endTime: '17:00',
      duration: 60,
      status: 'upcoming',
    },
    {
      id: '4',
      assignmentName: 'Philosophy Essay Draft',
      course: 'PHIL 101',
      startTime: '19:00',
      endTime: '21:00',
      duration: 120,
      status: 'upcoming',
    },
  ]);

  const [originalSchedule] = useState<ScheduleBlock[]>([...scheduleBlocks]);
  const [rescheduleHistory, setRescheduleHistory] = useState<RescheduleEvent[]>([]);
  const [atRiskAssignments, setAtRiskAssignments] = useState<string[]>([]);
  const [opportunities, setOpportunities] = useState<string[]>([]);

  const handleDelay = async (blockId: string, delayMinutes: number = 30) => {
    setIsRescheduling(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    const updatedBlocks = [...scheduleBlocks];
    const blockIndex = updatedBlocks.findIndex(b => b.id === blockId);
    
    if (blockIndex !== -1) {
      const block = updatedBlocks[blockIndex];
      
      // Store original time if first change
      if (!block.wasRescheduled) {
        block.originalStartTime = block.startTime;
        block.wasRescheduled = true;
      }

      // Delay current block
      const [hours, minutes] = block.startTime.split(':').map(Number);
      const newStartMinutes = hours * 60 + minutes + delayMinutes;
      const newStartHours = Math.floor(newStartMinutes / 60);
      const newStartMins = newStartMinutes % 60;
      block.startTime = `${newStartHours.toString().padStart(2, '0')}:${newStartMins.toString().padStart(2, '0')}`;
      
      const newEndMinutes = newStartMinutes + block.duration;
      const newEndHours = Math.floor(newEndMinutes / 60);
      const newEndMins = newEndMinutes % 60;
      block.endTime = `${newEndHours.toString().padStart(2, '0')}:${newEndMins.toString().padStart(2, '0')}`;

      // Cascade delays to following blocks
      for (let i = blockIndex + 1; i < updatedBlocks.length; i++) {
        const nextBlock = updatedBlocks[i];
        if (!nextBlock.wasRescheduled) {
          nextBlock.originalStartTime = nextBlock.startTime;
          nextBlock.wasRescheduled = true;
        }

        const [nextHours, nextMinutes] = nextBlock.startTime.split(':').map(Number);
        const nextStartMinutes = nextHours * 60 + nextMinutes + delayMinutes;
        const nextStartHours = Math.floor(nextStartMinutes / 60);
        const nextStartMins = nextStartMinutes % 60;
        nextBlock.startTime = `${nextStartHours.toString().padStart(2, '0')}:${nextStartMins.toString().padStart(2, '0')}`;
        
        const nextEndMinutes = nextStartMinutes + nextBlock.duration;
        const nextEndHours = Math.floor(nextEndMinutes / 60);
        const nextEndMins = nextEndMinutes % 60;
        nextBlock.endTime = `${nextEndHours.toString().padStart(2, '0')}:${nextEndMins.toString().padStart(2, '0')}`;
      }

      setScheduleBlocks(updatedBlocks);
      
      // Add to history
      const event: RescheduleEvent = {
        timestamp: new Date(),
        type: 'delay',
        affectedBlocks: updatedBlocks.length - blockIndex,
        reasoning: `Delayed by ${delayMinutes} minutes. Cascaded ${updatedBlocks.length - blockIndex - 1} future sessions to maintain optimal spacing.`,
      };
      setRescheduleHistory([event, ...rescheduleHistory]);

      // Check for at-risk assignments
      if (newEndHours >= 22) {
        setAtRiskAssignments([...atRiskAssignments, block.assignmentName]);
        setMode('behind');
      }
    }

    setIsRescheduling(false);
  };

  const handleAbortMission = async (blockId: string) => {
    setIsRescheduling(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));

    const block = scheduleBlocks.find(b => b.id === blockId);
    if (!block) return;

    // Remove the block
    const updatedBlocks = scheduleBlocks.filter(b => b.id !== blockId);
    
    // Redistribute time to other blocks
    const remainingBlocks = updatedBlocks.filter(b => b.status === 'upcoming');
    const extraTimePerBlock = Math.floor(block.duration / remainingBlocks.length);

    remainingBlocks.forEach(b => {
      b.duration += extraTimePerBlock;
      const [hours, minutes] = b.startTime.split(':').map(Number);
      const endMinutes = hours * 60 + minutes + b.duration;
      const endHours = Math.floor(endMinutes / 60);
      const endMins = endMinutes % 60;
      b.endTime = `${endHours.toString().padStart(2, '0')}:${endMins.toString().padStart(2, '0')}`;
    });

    setScheduleBlocks(updatedBlocks);

    const event: RescheduleEvent = {
      timestamp: new Date(),
      type: 'skip',
      affectedBlocks: remainingBlocks.length,
      reasoning: `Aborted ${block.assignmentName}. Redistributed ${extraTimePerBlock} minutes to each remaining task for better completion quality.`,
    };
    setRescheduleHistory([event, ...rescheduleHistory]);

    setIsRescheduling(false);
  };

  const handleCompress = async () => {
    setIsRescheduling(true);
    setMode('behind');
    
    await new Promise(resolve => setTimeout(resolve, 2000));

    const updatedBlocks = [...scheduleBlocks];
    const upcomingBlocks = updatedBlocks.filter(b => b.status === 'upcoming');

    // Compress by reducing duration by 20% and tightening gaps
    upcomingBlocks.forEach((block, index) => {
      if (!block.wasRescheduled) {
        block.originalStartTime = block.startTime;
        block.wasRescheduled = true;
      }

      // Reduce duration by 20%
      block.duration = Math.floor(block.duration * 0.8);

      // Tighten start times
      if (index === 0) {
        // First block starts ASAP
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        block.startTime = `${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`;
      } else {
        // Subsequent blocks start right after previous
        const prevBlock = upcomingBlocks[index - 1];
        block.startTime = prevBlock.endTime;
      }

      // Calculate new end time
      const [hours, minutes] = block.startTime.split(':').map(Number);
      const endMinutes = hours * 60 + minutes + block.duration;
      const endHours = Math.floor(endMinutes / 60);
      const endMins = endMinutes % 60;
      block.endTime = `${endHours.toString().padStart(2, '0')}:${endMins.toString().padStart(2, '0')}`;
    });

    setScheduleBlocks(updatedBlocks);

    const event: RescheduleEvent = {
      timestamp: new Date(),
      type: 'compress',
      affectedBlocks: upcomingBlocks.length,
      reasoning: `Compressed schedule by reducing session durations 20% and eliminating gaps. Critical to meet deadlines. Focus on core requirements only.`,
    };
    setRescheduleHistory([event, ...rescheduleHistory]);

    setIsRescheduling(false);
  };

  const handleUnexpectedTime = async (minutes: number = 60) => {
    setIsRescheduling(true);
    setMode('ahead');
    
    await new Promise(resolve => setTimeout(resolve, 1500));

    const updatedBlocks = [...scheduleBlocks];
    const upcomingBlocks = updatedBlocks.filter(b => b.status === 'upcoming');

    if (upcomingBlocks.length > 0) {
      const firstBlock = upcomingBlocks[0];
      
      if (!firstBlock.wasRescheduled) {
        firstBlock.originalStartTime = firstBlock.startTime;
        firstBlock.wasRescheduled = true;
      }

      // Move first block to now
      const now = new Date();
      firstBlock.startTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      const [hours, mins] = firstBlock.startTime.split(':').map(Number);
      const endMinutes = hours * 60 + mins + Math.min(minutes, firstBlock.duration);
      firstBlock.endTime = `${Math.floor(endMinutes / 60).toString().padStart(2, '0')}:${(endMinutes % 60).toString().padStart(2, '0')}`;
    }

    setScheduleBlocks(updatedBlocks);
    setOpportunities(['Get ahead on CS Algorithm Analysis', 'Build buffer for weekend']);

    const event: RescheduleEvent = {
      timestamp: new Date(),
      type: 'free_time',
      affectedBlocks: 1,
      reasoning: `Unexpected ${minutes} minutes available! Moved next task forward to build buffer time and reduce evening workload.`,
    };
    setRescheduleHistory([event, ...rescheduleHistory]);

    setIsRescheduling(false);
  };

  const getModeColor = () => {
    if (mode === 'behind') return { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' };
    if (mode === 'ahead') return { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30' };
    return { bg: 'bg-[#06B6D4]/20', text: 'text-[#06B6D4]', border: 'border-[#06B6D4]/30' };
  };

  const getModeIcon = () => {
    if (mode === 'behind') return <TrendingDown className="w-5 h-5" />;
    if (mode === 'ahead') return <TrendingUp className="w-5 h-5" />;
    return <CheckCircle className="w-5 h-5" />;
  };

  const getModeLabel = () => {
    if (mode === 'behind') return 'RUNNING BEHIND';
    if (mode === 'ahead') return 'AHEAD OF SCHEDULE';
    return 'ON TRACK';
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
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <RotateCcw className="w-10 h-10 text-[#06B6D4]" />
                <h1 className="text-4xl font-bold text-white">Adaptive Mission Control</h1>
              </div>
              <p className="text-white/60">
                Real-time schedule optimization when plans change
              </p>
            </div>

            {/* Mode Indicator */}
            <motion.div
              className={`${getModeColor().bg} ${getModeColor().border} border-2 px-6 py-3 rounded-xl flex items-center gap-3`}
              animate={{ scale: mode !== 'normal' ? [1, 1.05, 1] : 1 }}
              transition={{ duration: 1, repeat: mode !== 'normal' ? Infinity : 0 }}
            >
              <div className={getModeColor().text}>
                {getModeIcon()}
              </div>
              <div>
                <div className={`${getModeColor().text} font-bold text-sm`}>
                  {getModeLabel()}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => {
                const currentBlock = scheduleBlocks.find(b => b.status === 'current');
                if (currentBlock) handleDelay(currentBlock.id, 30);
              }}
              disabled={isRescheduling}
              className="glass-panel p-4 rounded-xl hover:bg-white/10 transition-all disabled:opacity-50"
            >
              <Clock className="w-6 h-6 text-[#F59E0B] mb-2" />
              <p className="text-white font-semibold text-sm">Mission Delay</p>
              <p className="text-white/60 text-xs">Starting 30min late</p>
            </button>

            <button
              onClick={() => {
                const currentBlock = scheduleBlocks.find(b => b.status === 'current');
                if (currentBlock) handleAbortMission(currentBlock.id);
              }}
              disabled={isRescheduling}
              className="glass-panel p-4 rounded-xl hover:bg-white/10 transition-all disabled:opacity-50"
            >
              <X className="w-6 h-6 text-red-400 mb-2" />
              <p className="text-white font-semibold text-sm">Abort Mission</p>
              <p className="text-white/60 text-xs">Skip this session</p>
            </button>

            <button
              onClick={handleCompress}
              disabled={isRescheduling}
              className="glass-panel p-4 rounded-xl hover:bg-white/10 transition-all disabled:opacity-50"
            >
              <Zap className="w-6 h-6 text-red-400 mb-2" />
              <p className="text-white font-semibold text-sm">Compress Mode</p>
              <p className="text-white/60 text-xs">Running behind</p>
            </button>

            <button
              onClick={() => handleUnexpectedTime(60)}
              disabled={isRescheduling}
              className="glass-panel p-4 rounded-xl hover:bg-white/10 transition-all disabled:opacity-50"
            >
              <PartyPopper className="w-6 h-6 text-green-400 mb-2" />
              <p className="text-white font-semibold text-sm">Free Time</p>
              <p className="text-white/60 text-xs">Class cancelled</p>
            </button>
          </div>
        </motion.div>

        {/* Alerts Section */}
        {(atRiskAssignments.length > 0 || opportunities.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* At Risk */}
            {atRiskAssignments.length > 0 && (
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="bg-red-500/10 border border-red-500/30 rounded-xl p-4"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-red-400 font-semibold mb-2">⚠️ At Risk of Being Late</p>
                    {atRiskAssignments.map((name, i) => (
                      <p key={i} className="text-white/80 text-sm">• {name}</p>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Opportunities */}
            {opportunities.length > 0 && (
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="bg-green-500/10 border border-green-500/30 rounded-xl p-4"
              >
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-green-400 font-semibold mb-2">✨ Opportunities</p>
                    {opportunities.map((opp, i) => (
                      <p key={i} className="text-white/80 text-sm">• {opp}</p>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* Reschedule Status */}
        <AnimatePresence>
          {isRescheduling && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-[#06B6D4]/10 border border-[#06B6D4]/30 rounded-xl p-4 mb-6"
            >
              <div className="flex items-center gap-3">
                <Loader2 className="w-5 h-5 text-[#06B6D4] animate-spin" />
                <div>
                  <p className="text-white font-semibold">AI Recalculating Trajectory...</p>
                  <p className="text-white/60 text-sm">
                    Optimizing remaining schedule for best outcomes
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Schedule Timeline */}
          <div className="lg:col-span-2">
            <div className="glass-panel p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-[#06B6D4]" />
                  Today's Trajectory
                </h2>
                <button
                  onClick={() => setShowOriginal(!showOriginal)}
                  className="text-sm text-[#06B6D4] hover:text-[#06B6D4]/80 flex items-center gap-1"
                >
                  {showOriginal ? 'Hide' : 'Show'} Original
                </button>
              </div>

              <Reorder.Group
                axis="y"
                values={scheduleBlocks}
                onReorder={setScheduleBlocks}
                className="space-y-3"
              >
                {scheduleBlocks.map((block) => (
                  <Reorder.Item key={block.id} value={block}>
                    <motion.div
                      layout
                      className={`relative rounded-xl p-5 cursor-grab active:cursor-grabbing border-2 transition-all ${
                        block.status === 'current'
                          ? 'bg-[#06B6D4]/20 border-[#06B6D4]'
                          : block.status === 'completed'
                          ? 'bg-green-500/10 border-green-500/30 opacity-50'
                          : 'bg-white/5 border-white/10'
                      }`}
                    >
                      {/* Original Time (Dotted Line) */}
                      {showOriginal && block.wasRescheduled && block.originalStartTime && (
                        <div className="absolute -top-6 left-16 text-white/40 text-xs">
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-px border-t-2 border-dashed border-white/40" />
                            <span>Was: {block.originalStartTime}</span>
                          </div>
                        </div>
                      )}

                      <div className="flex items-start gap-4">
                        <GripVertical className="w-5 h-5 text-white/40 flex-shrink-0 mt-1" />

                        {/* Time Display */}
                        <div className="min-w-[100px]">
                          <div className="text-[#06B6D4] font-bold text-lg">
                            {block.startTime}
                          </div>
                          <div className="text-white/40 text-sm">to</div>
                          <div className="text-[#06B6D4] font-bold text-lg">
                            {block.endTime}
                          </div>
                          {block.wasRescheduled && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="mt-2"
                            >
                              <span className="text-xs bg-[#F59E0B]/20 text-[#F59E0B] px-2 py-1 rounded-full">
                                Rescheduled
                              </span>
                            </motion.div>
                          )}
                        </div>

                        {/* Assignment Info */}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-semibold text-[#6B46C1] px-2 py-1 rounded-full bg-[#6B46C1]/20">
                              {block.course}
                            </span>
                            <span className="text-xs text-white/60">
                              {block.duration} min
                            </span>
                          </div>
                          <h3 className="text-white font-semibold mb-2">
                            {block.assignmentName}
                          </h3>
                        </div>

                        {/* Status/Actions */}
                        <div className="flex flex-col gap-2">
                          {block.status === 'current' && (
                            <>
                              <button
                                onClick={() => handleDelay(block.id, 15)}
                                disabled={isRescheduling}
                                className="px-3 py-1 rounded-lg bg-[#F59E0B]/20 text-[#F59E0B] text-xs font-semibold hover:bg-[#F59E0B]/30 transition-all disabled:opacity-50"
                              >
                                +15min
                              </button>
                              <button
                                onClick={() => handleAbortMission(block.id)}
                                disabled={isRescheduling}
                                className="px-3 py-1 rounded-lg bg-red-500/20 text-red-400 text-xs font-semibold hover:bg-red-500/30 transition-all disabled:opacity-50"
                              >
                                Abort
                              </button>
                            </>
                          )}
                          {block.status === 'completed' && (
                            <CheckCircle className="w-6 h-6 text-green-400" />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </Reorder.Item>
                ))}
              </Reorder.Group>

              <div className="mt-6 text-center text-white/40 text-sm">
                <GripVertical className="w-4 h-4 inline mr-1" />
                Drag to manually reschedule • AI learns from your changes
              </div>
            </div>
          </div>

          {/* History Sidebar */}
          <div>
            <div className="glass-panel p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <Brain className="w-6 h-6 text-[#06B6D4]" />
                <h2 className="text-xl font-bold text-white">AI Decisions</h2>
              </div>

              <div className="space-y-4">
                {rescheduleHistory.length === 0 ? (
                  <div className="text-center py-8">
                    <Sparkles className="w-12 h-12 mx-auto mb-3 text-white/20" />
                    <p className="text-white/40 text-sm">
                      No changes yet. AI will adapt when plans change.
                    </p>
                  </div>
                ) : (
                  rescheduleHistory.map((event, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white/5 rounded-xl p-4 border border-white/10"
                    >
                      <div className="flex items-start gap-3 mb-2">
                        {event.type === 'delay' && <Clock className="w-4 h-4 text-[#F59E0B] mt-0.5" />}
                        {event.type === 'skip' && <X className="w-4 h-4 text-red-400 mt-0.5" />}
                        {event.type === 'compress' && <Zap className="w-4 h-4 text-red-400 mt-0.5" />}
                        {event.type === 'free_time' && <TrendingUp className="w-4 h-4 text-green-400 mt-0.5" />}
                        <div className="flex-1">
                          <p className="text-white/60 text-xs mb-1">
                            {event.timestamp.toLocaleTimeString()}
                          </p>
                          <p className="text-white text-sm font-semibold mb-1">
                            {event.type === 'delay' && '⏱️ Delayed'}
                            {event.type === 'skip' && '❌ Skipped'}
                            {event.type === 'compress' && '⚡ Compressed'}
                            {event.type === 'free_time' && '✨ Opportunity'}
                          </p>
                          <p className="text-white/80 text-xs">
                            Affected {event.affectedBlocks} session{event.affectedBlocks !== 1 ? 's' : ''}
                          </p>
                        </div>
                      </div>
                      <div className="bg-[#06B6D4]/10 rounded-lg p-3 border border-[#06B6D4]/20">
                        <div className="flex items-start gap-2">
                          <Brain className="w-3 h-3 text-[#06B6D4] flex-shrink-0 mt-0.5" />
                          <p className="text-white/80 text-xs italic">
                            {event.reasoning}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Learning Indicator */}
              {rescheduleHistory.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-6 pt-6 border-t border-white/10"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-[#6B46C1]" />
                    <p className="text-white/80 text-sm font-semibold">AI Learning Active</p>
                  </div>
                  <p className="text-white/60 text-xs">
                    Recording your patterns to improve future schedules
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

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

