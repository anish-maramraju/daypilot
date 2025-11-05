'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Rocket,
  Calendar,
  Clock,
  BookOpen,
  Target,
  Zap,
  Plus,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface AddScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: any) => void;
}

export default function AddScheduleModal({ isOpen, onClose, onSubmit }: AddScheduleModalProps) {
  const [step, setStep] = useState(1);
  const [isLaunching, setIsLaunching] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    course: '',
    type: 'homework',
    dueDate: '',
    estimatedHours: 2,
    priority: 'medium',
    description: '',
  });

  const handleSubmit = () => {
    setIsLaunching(true);

    setTimeout(() => {
      if (onSubmit) {
        onSubmit(formData);
      }
      setTimeout(() => {
        setIsLaunching(false);
        setStep(1);
        setFormData({
          title: '',
          course: '',
          type: 'homework',
          dueDate: '',
          estimatedHours: 2,
          priority: 'medium',
          description: '',
        });
        onClose();
      }, 2000);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="add-schedule-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
        {/* Launch Animation */}
        {isLaunching && (
          <motion.div
            initial={{ y: 0, scale: 1 }}
            animate={{ y: '-100vh', scale: 0.3 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="fixed z-[60]"
          >
            <motion.div className="relative">
              <Rocket className="w-32 h-32 text-[#10B981]" style={{ transform: 'rotate(-45deg)' }} />
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.5, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="absolute bottom-0 right-0 w-24 h-32 bg-gradient-to-t from-[#10B981] via-[#06B6D4] to-transparent blur-2xl"
              />
            </motion.div>
          </motion.div>
        )}

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="glass-panel rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#10B981] via-[#06B6D4] to-[#8B5CF6] p-6 relative overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-white/10"
            />
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles className="w-8 h-8 text-white" />
                </motion.div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Launch New Mission</h2>
                  <p className="text-white/80 text-sm">Step {step} of 2</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-5"
              >
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Assignment Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Calculus Problem Set 5"
                    className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2 flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      Course
                    </label>
                    <input
                      type="text"
                      value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      placeholder="e.g., MATH 201"
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                    >
                      <option value="homework">📝 Homework</option>
                      <option value="exam">📚 Exam</option>
                      <option value="project">🚀 Project</option>
                      <option value="reading">📖 Reading</option>
                      <option value="essay">✍️ Essay</option>
                      <option value="lab">🧪 Lab</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Due Date
                    </label>
                    <input
                      type="datetime-local"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Est. Hours: {formData.estimatedHours}h
                    </label>
                    <input
                      type="range"
                      min="0.5"
                      max="20"
                      step="0.5"
                      value={formData.estimatedHours}
                      onChange={(e) =>
                        setFormData({ ...formData, estimatedHours: parseFloat(e.target.value) })
                      }
                      className="w-full h-10 bg-white/5 border border-white/20 rounded-xl px-4 accent-[#10B981]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Priority Level
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'low', label: 'Low', color: '#10B981' },
                      { value: 'medium', label: 'Medium', color: '#F59E0B' },
                      { value: 'high', label: 'High', color: '#EF4444' },
                    ].map((priority) => (
                      <button
                        key={priority.value}
                        onClick={() => setFormData({ ...formData, priority: priority.value })}
                        className={`py-3 rounded-xl font-medium transition-all ${
                          formData.priority === priority.value
                            ? 'text-white scale-105 shadow-lg'
                            : 'text-white/60 bg-white/5 hover:bg-white/10'
                        }`}
                        style={{
                          background:
                            formData.priority === priority.value
                              ? priority.color
                              : undefined,
                        }}
                      >
                        {priority.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-5"
              >
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Additional Details (Optional)
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Any specific requirements, notes, or details about this assignment..."
                    rows={6}
                    className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent resize-none"
                  />
                </div>

                {/* Mission Preview */}
                <div className="glass-panel-inner rounded-xl p-4">
                  <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#10B981]" />
                    Mission Preview
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-white/70">
                      <span>Assignment:</span>
                      <span className="text-white font-medium">{formData.title || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>Course:</span>
                      <span className="text-white font-medium">{formData.course || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>Estimated Time:</span>
                      <span className="text-white font-medium">{formData.estimatedHours}h</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>Priority:</span>
                      <span className="text-white font-medium capitalize">
                        {formData.priority}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#10B981]/10 border border-[#10B981]/30 rounded-xl p-4">
                  <p className="text-[#10B981] text-sm flex items-start gap-2">
                    <Sparkles className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>
                      AI will analyze this assignment and create an optimal study schedule based
                      on your available time and energy patterns!
                    </span>
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-white/10 flex gap-3">
            {step === 1 ? (
              <>
                <button
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl font-semibold text-white bg-white/5 hover:bg-white/10 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setStep(2)}
                  disabled={!formData.title || !formData.course || !formData.dueDate}
                  className="flex-1 py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #06B6D4 0%, #10B981 100%)',
                  }}
                >
                  Next Step
                  <Zap className="w-5 h-5" />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-xl font-semibold text-white bg-white/5 hover:bg-white/10 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isLaunching}
                  className="flex-1 py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-50 transition-all hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #10B981 0%, #8B5CF6 100%)',
                  }}
                >
                  {isLaunching ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <Rocket className="w-5 h-5" />
                      </motion.div>
                      Launching...
                    </>
                  ) : (
                    <>
                      <Rocket className="w-5 h-5" />
                      Launch Mission!
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );
}

