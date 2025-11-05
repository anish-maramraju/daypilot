'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  BookOpen,
  Calendar,
  Clock,
  AlertTriangle,
  Sparkles,
  Upload,
  Brain,
  Zap,
  CheckCircle,
  TrendingUp,
  FileText,
  Loader2,
} from 'lucide-react';

interface AddAssignmentProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (assignment: any) => void;
}

interface AIEstimate {
  estimatedHours: number;
  confidence: number;
  reasoning: string;
  suggestedSessions: {
    count: number;
    duration: number;
    reasoning: string;
  };
  priorityScore: number;
  warnings: string[];
  conflicts: string[];
}

export default function AddAssignment({ isOpen, onClose, onAdd }: AddAssignmentProps) {
  const [isCalculating, setIsCalculating] = useState(false);
  const [showEstimate, setShowEstimate] = useState(false);

  // Form state
  const [course, setCourse] = useState('');
  const [title, setTitle] = useState('');
  const [type, setType] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [description, setDescription] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // AI Estimate state
  const [aiEstimate, setAiEstimate] = useState<AIEstimate | null>(null);

  // Sample courses
  const courses = [
    'MATH 221 - Calculus III',
    'CS 374 - Algorithms',
    'PHYS 211 - Classical Mechanics',
    'HIST 150 - Western Civilization',
    'ENGL 101 - Composition',
    'BIO 150 - Molecular Biology',
  ];

  const assignmentTypes = [
    { value: 'exam', label: '📝 Exam', baseHours: 8 },
    { value: 'essay', label: '✍️ Essay', baseHours: 6 },
    { value: 'project', label: '🔬 Project', baseHours: 12 },
    { value: 'homework', label: '📄 Homework', baseHours: 2 },
    { value: 'reading', label: '📖 Reading', baseHours: 1.5 },
    { value: 'lab', label: '🧪 Lab Report', baseHours: 4 },
  ];

  // Calculate AI estimate when key fields change
  useEffect(() => {
    if (course && title && type && dueDate) {
      calculateAIEstimate();
    }
  }, [course, title, type, dueDate, description]);

  const calculateAIEstimate = async () => {
    setIsCalculating(true);
    setShowEstimate(false);

    // Simulate AI calculation
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In production, call OpenAI API here
    const baseHours = assignmentTypes.find((t) => t.value === type)?.baseHours || 4;
    
    // Calculate time until due
    const now = new Date();
    const due = new Date(dueDate + 'T' + (dueTime || '23:59'));
    const hoursUntilDue = (due.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    // Generate warnings
    const warnings: string[] = [];
    if (hoursUntilDue < baseHours * 2) {
      warnings.push('⚠️ Critical: Not enough time before deadline! Recommend starting immediately.');
    } else if (hoursUntilDue < baseHours * 4) {
      warnings.push('⚡ Tight schedule: Little buffer time available.');
    }

    // Check for conflicts (simulated)
    const conflicts: string[] = [];
    if (course.includes('MATH') || course.includes('CS')) {
      conflicts.push('2 other technical assignments due this week');
    }

    // Calculate priority score
    const urgencyFactor = Math.max(0, 100 - (hoursUntilDue / 168) * 100); // Higher if due soon
    const difficultyFactor = baseHours * 10;
    const priorityScore = Math.min(100, Math.round(urgencyFactor * 0.6 + difficultyFactor * 0.4));

    // Suggest optimal sessions
    const suggestedSessionCount = Math.ceil(baseHours / 2);
    const sessionDuration = baseHours / suggestedSessionCount;

    setAiEstimate({
      estimatedHours: baseHours,
      confidence: 87,
      reasoning: `Based on ${type} complexity, course difficulty, and your past ${course.split(' ')[0]} assignments, this will require approximately ${baseHours} hours. ${description.length > 50 ? 'Detailed description suggests additional complexity.' : ''}`,
      suggestedSessions: {
        count: suggestedSessionCount,
        duration: sessionDuration,
        reasoning: `Breaking into ${suggestedSessionCount} sessions prevents fatigue and improves retention. Each ${sessionDuration.toFixed(1)}h session allows for deep work.`,
      },
      priorityScore,
      warnings,
      conflicts,
    });

    setShowEstimate(true);
    setIsCalculating(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
      // In production, send to AI for analysis
    }
  };

  const handleAddToQueue = () => {
    const assignment = {
      id: Date.now().toString(),
      course,
      title,
      type,
      dueDate: new Date(dueDate + 'T' + (dueTime || '23:59')),
      description,
      estimatedHours: aiEstimate?.estimatedHours || 0,
      priorityScore: aiEstimate?.priorityScore || 0,
    };
    onAdd(assignment);
    onClose();
  };

  const getPriorityColor = (score: number) => {
    if (score >= 80) return { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' };
    if (score >= 60) return { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30' };
    if (score >= 40) return { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30' };
    return { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30' };
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="glass-panel rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="sticky top-0 bg-[#0A0E1A]/95 backdrop-blur-lg border-b border-white/10 p-6 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#6B46C1] flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">New Mission Parameters</h2>
                      <p className="text-white/60 text-sm">AI will calculate optimal trajectory</p>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
                  >
                    <X className="w-6 h-6 text-white/60" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Course */}
                  <div>
                    <label className="block text-white/80 text-sm font-semibold mb-2">
                      Course Designation
                    </label>
                    <select
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent"
                    >
                      <option value="" className="bg-[#0A0E1A]">Select course...</option>
                      {courses.map((c) => (
                        <option key={c} value={c} className="bg-[#0A0E1A]">
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Assignment Type */}
                  <div>
                    <label className="block text-white/80 text-sm font-semibold mb-2">
                      Mission Type
                    </label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent"
                    >
                      <option value="" className="bg-[#0A0E1A]">Select type...</option>
                      {assignmentTypes.map((t) => (
                        <option key={t.value} value={t.value} className="bg-[#0A0E1A]">
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Title */}
                  <div className="md:col-span-2">
                    <label className="block text-white/80 text-sm font-semibold mb-2">
                      Mission Title
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g., Problem Set 7, Essay on Renaissance"
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent"
                    />
                  </div>

                  {/* Due Date */}
                  <div>
                    <label className="block text-white/80 text-sm font-semibold mb-2">
                      Launch Deadline (Date)
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className="w-full bg-white/5 border border-white/20 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Due Time */}
                  <div>
                    <label className="block text-white/80 text-sm font-semibold mb-2">
                      Launch Deadline (Time)
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <input
                        type="time"
                        value={dueTime}
                        onChange={(e) => setDueTime(e.target.value)}
                        className="w-full bg-white/5 border border-white/20 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <label className="block text-white/80 text-sm font-semibold mb-2">
                    Mission Requirements
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the assignment requirements, topics covered, expected deliverables..."
                    rows={4}
                    className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent resize-none"
                  />
                </div>

                {/* File Upload */}
                <div className="mb-6">
                  <label className="block text-white/80 text-sm font-semibold mb-2">
                    Supporting Documents (Optional)
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                      accept=".pdf,.doc,.docx"
                    />
                    <label
                      htmlFor="file-upload"
                      className="flex items-center justify-center gap-3 w-full bg-white/5 border-2 border-dashed border-white/20 rounded-xl px-4 py-6 cursor-pointer hover:bg-white/10 hover:border-[#06B6D4]/50 transition-all"
                    >
                      <Upload className="w-6 h-6 text-white/40" />
                      <div className="text-center">
                        <p className="text-white/80 text-sm">
                          {uploadedFile ? uploadedFile.name : 'Upload syllabus or rubric for AI analysis'}
                        </p>
                        <p className="text-white/40 text-xs mt-1">PDF, DOC, DOCX</p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* AI Calculation Status */}
                {isCalculating && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#06B6D4]/10 border border-[#06B6D4]/30 rounded-xl p-4 mb-6"
                  >
                    <div className="flex items-center gap-3">
                      <Loader2 className="w-5 h-5 text-[#06B6D4] animate-spin" />
                      <div>
                        <p className="text-white font-semibold">Calculating Trajectory...</p>
                        <p className="text-white/60 text-sm">
                          AI analyzing complexity, deadline, and optimal scheduling
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* AI Estimate Results */}
                {showEstimate && aiEstimate && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6 mb-6"
                  >
                    {/* Warnings */}
                    {aiEstimate.warnings.length > 0 && (
                      <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                        <div className="flex items-start gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-red-400 font-semibold mb-2">Mission Alerts</p>
                            {aiEstimate.warnings.map((warning, i) => (
                              <p key={i} className="text-white/80 text-sm">
                                {warning}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Time Estimate */}
                    <div className="glass-panel-inner p-6 rounded-xl">
                      <div className="flex items-center gap-3 mb-4">
                        <Brain className="w-6 h-6 text-[#06B6D4]" />
                        <h3 className="text-white font-bold text-lg">AI Trajectory Calculation</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        {/* Estimated Hours */}
                        <div className="bg-[#06B6D4]/10 rounded-lg p-4 border border-[#06B6D4]/20">
                          <div className="text-[#06B6D4] text-sm mb-1">Estimated Duration</div>
                          <div className="text-white text-3xl font-bold">
                            {aiEstimate.estimatedHours}h
                          </div>
                          <div className="text-white/60 text-xs mt-1">
                            {aiEstimate.confidence}% confidence
                          </div>
                        </div>

                        {/* Suggested Sessions */}
                        <div className="bg-[#6B46C1]/10 rounded-lg p-4 border border-[#6B46C1]/20">
                          <div className="text-[#6B46C1] text-sm mb-1">Optimal Sessions</div>
                          <div className="text-white text-3xl font-bold">
                            {aiEstimate.suggestedSessions.count}x
                          </div>
                          <div className="text-white/60 text-xs mt-1">
                            {aiEstimate.suggestedSessions.duration.toFixed(1)}h each
                          </div>
                        </div>

                        {/* Priority Score */}
                        <div
                          className={`${getPriorityColor(aiEstimate.priorityScore).bg} rounded-lg p-4 border ${getPriorityColor(aiEstimate.priorityScore).border}`}
                        >
                          <div className={`${getPriorityColor(aiEstimate.priorityScore).text} text-sm mb-1`}>
                            Priority Level
                          </div>
                          <div className="text-white text-3xl font-bold">
                            {aiEstimate.priorityScore}
                          </div>
                          <div className="text-white/60 text-xs mt-1">out of 100</div>
                        </div>
                      </div>

                      {/* AI Reasoning */}
                      <div className="bg-white/5 rounded-lg p-4 border border-white/10 mb-4">
                        <div className="flex items-start gap-2">
                          <Sparkles className="w-4 h-4 text-[#06B6D4] flex-shrink-0 mt-1" />
                          <p className="text-white/80 text-sm italic">{aiEstimate.reasoning}</p>
                        </div>
                      </div>

                      {/* Session Breakdown */}
                      <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <div className="flex items-center gap-2 mb-3">
                          <Zap className="w-4 h-4 text-[#6B46C1]" />
                          <p className="text-white font-semibold text-sm">Recommended Approach</p>
                        </div>
                        <p className="text-white/80 text-sm">
                          {aiEstimate.suggestedSessions.reasoning}
                        </p>
                      </div>
                    </div>

                    {/* Conflicts */}
                    {aiEstimate.conflicts.length > 0 && (
                      <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4">
                        <div className="flex items-start gap-3">
                          <AlertTriangle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-orange-400 font-semibold mb-2">Schedule Conflicts</p>
                            {aiEstimate.conflicts.map((conflict, i) => (
                              <p key={i} className="text-white/80 text-sm">
                                • {conflict}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Recommended Schedule Preview */}
                    <div className="glass-panel-inner p-6 rounded-xl">
                      <div className="flex items-center gap-3 mb-4">
                        <TrendingUp className="w-6 h-6 text-[#06B6D4]" />
                        <h3 className="text-white font-bold text-lg">Recommended Schedule</h3>
                      </div>
                      <div className="space-y-2">
                        {Array.from({ length: aiEstimate.suggestedSessions.count }).map((_, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between bg-white/5 rounded-lg p-3 border border-white/10"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-[#06B6D4]/20 flex items-center justify-center text-[#06B6D4] font-bold text-sm">
                                {i + 1}
                              </div>
                              <div>
                                <p className="text-white text-sm font-semibold">
                                  Session {i + 1}
                                </p>
                                <p className="text-white/60 text-xs">
                                  {aiEstimate.suggestedSessions.duration.toFixed(1)} hours
                                </p>
                              </div>
                            </div>
                            <CheckCircle className="w-5 h-5 text-white/40" />
                          </div>
                        ))}
                      </div>
                      <p className="text-white/60 text-xs mt-4 text-center">
                        AI will automatically schedule these sessions at optimal times
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={onClose}
                    className="flex-1 px-6 py-3 rounded-xl font-semibold text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                  >
                    Cancel Mission
                  </button>
                  <button
                    onClick={handleAddToQueue}
                    disabled={!showEstimate || !course || !title || !type || !dueDate}
                    className="flex-1 px-6 py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#06B6D4]/30"
                    style={{
                      background: 'linear-gradient(135deg, #06B6D4 0%, #6B46C1 100%)',
                    }}
                  >
                    <CheckCircle className="w-5 h-5" />
                    Add to Mission Queue
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          <style jsx>{`
            .glass-panel {
              background: rgba(10, 14, 26, 0.95);
              backdrop-filter: blur(20px);
              border: 1px solid rgba(255, 255, 255, 0.1);
              box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            }
            .glass-panel-inner {
              background: rgba(255, 255, 255, 0.03);
              backdrop-filter: blur(10px);
              border: 1px solid rgba(255, 255, 255, 0.1);
            }
          `}</style>
        </>
      )}
    </AnimatePresence>
  );
}

