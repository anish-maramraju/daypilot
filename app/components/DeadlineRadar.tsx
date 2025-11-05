'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Clock,
  BookOpen,
  AlertTriangle,
  Calendar,
  Zap,
  Target,
  Radio,
} from 'lucide-react';

interface Assignment {
  id: string;
  name: string;
  course: string;
  dueDate: Date;
  estimatedHours: number;
  type: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  description?: string;
}

interface RadarAssignment extends Assignment {
  angle: number;
  distance: number; // 0-100, 0 = center (now), 100 = far future
  size: number; // dot size based on hours
}

export default function DeadlineRadar() {
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: '1',
      name: 'Physics Problem Set 7',
      course: 'PHYS 201',
      dueDate: new Date(Date.now() + 18 * 60 * 60 * 1000), // 18 hours
      estimatedHours: 3,
      type: 'problem_set',
      priority: 'critical',
      description: 'Chapters 8-9, focusing on thermodynamics',
    },
    {
      id: '2',
      name: 'CS Data Structures Project',
      course: 'CS 225',
      dueDate: new Date(Date.now() + 36 * 60 * 60 * 1000), // 36 hours
      estimatedHours: 5,
      type: 'project',
      priority: 'critical',
      description: 'Implement Red-Black Tree with balancing',
    },
    {
      id: '3',
      name: 'Calculus Problem Set 8',
      course: 'MATH 221',
      dueDate: new Date(Date.now() + 2.5 * 24 * 60 * 60 * 1000), // 2.5 days
      estimatedHours: 2.5,
      type: 'problem_set',
      priority: 'high',
      description: 'Integration techniques and applications',
    },
    {
      id: '4',
      name: 'History Essay Draft',
      course: 'HIST 150',
      dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days
      estimatedHours: 4,
      type: 'essay',
      priority: 'medium',
      description: 'The Renaissance and its impact on modern thought',
    },
    {
      id: '5',
      name: 'Biology Lab Report',
      course: 'BIO 150',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days
      estimatedHours: 3,
      type: 'lab',
      priority: 'medium',
      description: 'DNA extraction and analysis procedures',
    },
    {
      id: '6',
      name: 'Economics Reading',
      course: 'ECON 102',
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      estimatedHours: 1.5,
      type: 'reading',
      priority: 'low',
      description: 'Chapters 10-12: Market structures',
    },
    {
      id: '7',
      name: 'Philosophy Essay Final',
      course: 'PHIL 101',
      dueDate: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000), // 9 days
      estimatedHours: 6,
      type: 'essay',
      priority: 'medium',
      description: 'Ethics and moral philosophy final paper',
    },
  ]);

  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [radarAssignments, setRadarAssignments] = useState<RadarAssignment[]>([]);
  const [dangerZoneEntries, setDangerZoneEntries] = useState<Set<string>>(new Set());

  const radarSize = 500;
  const centerX = radarSize / 2;
  const centerY = radarSize / 2;
  const maxRadius = radarSize / 2 - 40;

  // Warning zones (in hours)
  const zones = [
    { hours: 24, radius: 0.2, label: '24h', color: '#EF4444' },
    { hours: 72, radius: 0.4, label: '3 days', color: '#F59E0B' },
    { hours: 168, radius: 0.7, label: '1 week', color: '#F59E0B' },
  ];

  useEffect(() => {
    const updateRadarPositions = () => {
      const now = Date.now();
      const maxTime = 14 * 24 * 60 * 60 * 1000; // 2 weeks

      const radar: RadarAssignment[] = assignments.map((assignment, index) => {
        const timeUntilDue = assignment.dueDate.getTime() - now;
        const hoursUntilDue = timeUntilDue / (1000 * 60 * 60);
        
        // Calculate distance (0 = now, 100 = 2 weeks away)
        const distance = Math.min(100, (timeUntilDue / maxTime) * 100);
        
        // Spread assignments around the circle
        const angle = (index / assignments.length) * 360;
        
        // Size based on estimated hours (bigger = more work)
        const size = Math.min(30, 10 + assignment.estimatedHours * 2);

        // Check if entering danger zone
        if (hoursUntilDue <= 24 && !dangerZoneEntries.has(assignment.id)) {
          setDangerZoneEntries(prev => new Set(prev).add(assignment.id));
          playWarningSound();
        }

        return {
          ...assignment,
          angle,
          distance,
          size,
        };
      });

      setRadarAssignments(radar);
    };

    updateRadarPositions();
    const interval = setInterval(updateRadarPositions, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [assignments]);

  const playWarningSound = () => {
    // In production, play actual sound effect
    console.log('🚨 WARNING: Assignment entering danger zone!');
  };

  const polarToCartesian = (angle: number, distance: number) => {
    const angleRad = (angle - 90) * (Math.PI / 180);
    const radius = (distance / 100) * maxRadius;
    return {
      x: centerX + radius * Math.cos(angleRad),
      y: centerY + radius * Math.sin(angleRad),
    };
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return '#EF4444';
      case 'high': return '#F59E0B';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return '#06B6D4';
    }
  };

  const getTimeUntilDue = (dueDate: Date) => {
    const hours = Math.floor((dueDate.getTime() - Date.now()) / (1000 * 60 * 60));
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    return `${days}d ${hours % 24}h`;
  };

  const getZoneStatus = (assignment: RadarAssignment) => {
    const hoursUntilDue = (assignment.dueDate.getTime() - Date.now()) / (1000 * 60 * 60);
    if (hoursUntilDue <= 24) return 'CRITICAL ZONE';
    if (hoursUntilDue <= 72) return 'DANGER ZONE';
    if (hoursUntilDue <= 168) return 'WARNING ZONE';
    return 'SAFE DISTANCE';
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
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Radio className="w-10 h-10 text-[#06B6D4]" />
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-[#06B6D4] rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">Deadline Radar</h1>
                <p className="text-white/60">
                  Incoming assignments detected on approach vector
                </p>
              </div>
            </div>

            <div className="glass-panel px-4 py-2 rounded-xl">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-[#06B6D4]" />
                <div className="text-right">
                  <div className="text-white font-bold">{assignments.length}</div>
                  <div className="text-white/60 text-xs">Objects Tracked</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Radar Display */}
          <div className="lg:col-span-2">
            <div className="glass-panel p-8 rounded-2xl">
              <div className="flex justify-center">
                <svg
                  width={radarSize}
                  height={radarSize}
                  viewBox={`0 0 ${radarSize} ${radarSize}`}
                  className="relative"
                >
                  {/* Background circles */}
                  <defs>
                    <radialGradient id="radarGradient" cx="50%" cy="50%">
                      <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="#0A0E1A" stopOpacity="0" />
                    </radialGradient>
                    
                    {/* Glow effects */}
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Radar background */}
                  <circle
                    cx={centerX}
                    cy={centerY}
                    r={maxRadius}
                    fill="url(#radarGradient)"
                    stroke="rgba(6, 182, 212, 0.2)"
                    strokeWidth="1"
                  />

                  {/* Warning zones */}
                  {zones.map((zone, index) => (
                    <g key={zone.hours}>
                      <circle
                        cx={centerX}
                        cy={centerY}
                        r={zone.radius * maxRadius}
                        fill="none"
                        stroke={zone.color}
                        strokeWidth="2"
                        strokeDasharray="5,5"
                        opacity="0.3"
                      />
                      <text
                        x={centerX}
                        y={centerY - zone.radius * maxRadius + 15}
                        textAnchor="middle"
                        fill={zone.color}
                        fontSize="12"
                        opacity="0.6"
                      >
                        {zone.label}
                      </text>
                    </g>
                  ))}

                  {/* Scanning line animation */}
                  <motion.line
                    x1={centerX}
                    y1={centerY}
                    x2={centerX}
                    y2={centerY - maxRadius}
                    stroke="rgba(6, 182, 212, 0.5)"
                    strokeWidth="2"
                    filter="url(#glow)"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    style={{ transformOrigin: `${centerX}px ${centerY}px` }}
                  />

                  {/* Grid lines */}
                  {[0, 90, 180, 270].map((angle) => (
                    <line
                      key={angle}
                      x1={centerX}
                      y1={centerY}
                      x2={
                        centerX +
                        maxRadius * Math.cos(((angle - 90) * Math.PI) / 180)
                      }
                      y2={
                        centerY +
                        maxRadius * Math.sin(((angle - 90) * Math.PI) / 180)
                      }
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Center (pilot) */}
                  <motion.circle
                    cx={centerX}
                    cy={centerY}
                    r="8"
                    fill="#06B6D4"
                    filter="url(#glow)"
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <circle
                    cx={centerX}
                    cy={centerY}
                    r="12"
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="2"
                    opacity="0.3"
                  />

                  {/* Assignment dots with trajectories */}
                  {radarAssignments.map((assignment) => {
                    const pos = polarToCartesian(assignment.angle, assignment.distance);
                    const centerPos = { x: centerX, y: centerY };

                    return (
                      <g key={assignment.id}>
                        {/* Trajectory line */}
                        <motion.line
                          x1={pos.x}
                          y1={pos.y}
                          x2={centerPos.x}
                          y2={centerPos.y}
                          stroke={getPriorityColor(assignment.priority)}
                          strokeWidth="1"
                          strokeDasharray="3,3"
                          opacity="0.2"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 2 }}
                        />

                        {/* Assignment dot */}
                        <motion.circle
                          cx={pos.x}
                          cy={pos.y}
                          r={assignment.size / 2}
                          fill={getPriorityColor(assignment.priority)}
                          opacity="0.8"
                          filter="url(#glow)"
                          className="cursor-pointer"
                          onClick={() => setSelectedAssignment(assignment)}
                          whileHover={{ scale: 1.3, opacity: 1 }}
                          initial={{ scale: 0 }}
                          animate={{
                            scale: 1,
                            y: [0, -2, 0],
                          }}
                          transition={{
                            scale: { duration: 0.5 },
                            y: {
                              duration: 2,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            },
                          }}
                        />

                        {/* Outer ring */}
                        <motion.circle
                          cx={pos.x}
                          cy={pos.y}
                          r={assignment.size / 2 + 4}
                          fill="none"
                          stroke={getPriorityColor(assignment.priority)}
                          strokeWidth="2"
                          opacity="0.4"
                          animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.4, 0.1, 0.4],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
                        />

                        {/* Course label */}
                        <text
                          x={pos.x}
                          y={pos.y - assignment.size / 2 - 8}
                          textAnchor="middle"
                          fill={getPriorityColor(assignment.priority)}
                          fontSize="10"
                          fontWeight="bold"
                          opacity="0.8"
                        >
                          {assignment.course}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Legend */}
              <div className="mt-6 flex items-center justify-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
                  <span className="text-white/60 text-sm">Critical</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                  <span className="text-white/60 text-sm">High</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#10B981]" />
                  <span className="text-white/60 text-sm">Low</span>
                </div>
              </div>
              <p className="text-center text-white/40 text-xs mt-4">
                Dot size indicates estimated hours • Click for details
              </p>
            </div>
          </div>

          {/* Assignment List */}
          <div>
            <div className="glass-panel p-6 rounded-2xl">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#F59E0B]" />
                Tracked Objects
              </h2>

              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                {radarAssignments
                  .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())
                  .map((assignment) => {
                    const zoneStatus = getZoneStatus(assignment);
                    const isInDanger = assignment.distance < 40;

                    return (
                      <motion.div
                        key={assignment.id}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        onClick={() => setSelectedAssignment(assignment)}
                        className={`rounded-xl p-4 cursor-pointer border-2 transition-all ${
                          isInDanger
                            ? 'bg-red-500/10 border-red-500/30 hover:bg-red-500/20'
                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{
                                backgroundColor: getPriorityColor(assignment.priority),
                              }}
                            />
                            <span className="text-xs font-semibold text-white/60">
                              {assignment.course}
                            </span>
                          </div>
                          <span
                            className={`text-xs font-bold ${
                              isInDanger ? 'text-red-400' : 'text-[#06B6D4]'
                            }`}
                          >
                            {getTimeUntilDue(assignment.dueDate)}
                          </span>
                        </div>

                        <h3 className="text-white font-semibold text-sm mb-2">
                          {assignment.name}
                        </h3>

                        <div className="flex items-center justify-between text-xs">
                          <span className="text-white/60">
                            {assignment.estimatedHours}h estimated
                          </span>
                          <span
                            className={`font-semibold ${
                              isInDanger ? 'text-red-400' : 'text-white/60'
                            }`}
                          >
                            {zoneStatus}
                          </span>
                        </div>

                        {isInDanger && (
                          <motion.div
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="mt-2 flex items-center gap-1 text-red-400 text-xs"
                          >
                            <AlertTriangle className="w-3 h-3" />
                            <span>Immediate action required</span>
                          </motion.div>
                        )}
                      </motion.div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Assignment Detail Modal */}
      <AnimatePresence>
        {selectedAssignment && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAssignment(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="glass-panel rounded-2xl max-w-md w-full p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor: `${getPriorityColor(selectedAssignment.priority)}20`,
                      }}
                    >
                      <BookOpen
                        className="w-6 h-6"
                        style={{ color: getPriorityColor(selectedAssignment.priority) }}
                      />
                    </div>
                    <div>
                      <div className="text-xs text-white/60 mb-1">
                        {selectedAssignment.course}
                      </div>
                      <h3 className="text-white font-bold text-lg">
                        {selectedAssignment.name}
                      </h3>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedAssignment(null)}
                    className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center"
                  >
                    <X className="w-5 h-5 text-white/60" />
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Time Until Due */}
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-[#06B6D4]" />
                      <span className="text-white/60 text-sm">Time Remaining</span>
                    </div>
                    <div className="text-3xl font-bold text-[#06B6D4]">
                      {getTimeUntilDue(selectedAssignment.dueDate)}
                    </div>
                    <div className="text-white/40 text-xs mt-1">
                      Due: {selectedAssignment.dueDate.toLocaleDateString()}{' '}
                      {selectedAssignment.dueDate.toLocaleTimeString()}
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <div className="text-white/60 text-xs mb-1">Estimated Time</div>
                      <div className="text-white font-bold">
                        {selectedAssignment.estimatedHours}h
                      </div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <div className="text-white/60 text-xs mb-1">Priority</div>
                      <div
                        className="font-bold capitalize"
                        style={{ color: getPriorityColor(selectedAssignment.priority) }}
                      >
                        {selectedAssignment.priority}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  {selectedAssignment.description && (
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <div className="text-white/60 text-sm mb-2">Description</div>
                      <p className="text-white/80 text-sm">
                        {selectedAssignment.description}
                      </p>
                    </div>
                  )}

                  {/* Status */}
                  <div
                    className="rounded-xl p-4 border-2"
                    style={{
                      backgroundColor: `${getPriorityColor(selectedAssignment.priority)}10`,
                      borderColor: `${getPriorityColor(selectedAssignment.priority)}30`,
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <Zap
                        className="w-5 h-5"
                        style={{ color: getPriorityColor(selectedAssignment.priority) }}
                      />
                      <span
                        className="font-semibold"
                        style={{ color: getPriorityColor(selectedAssignment.priority) }}
                      >
                        {getZoneStatus(selectedAssignment as RadarAssignment)}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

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

