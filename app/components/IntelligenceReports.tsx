'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  TrendingUp,
  Clock,
  Target,
  AlertTriangle,
  Sparkles,
  Download,
  Mail,
  Calendar,
  BookOpen,
  Zap,
  CheckCircle,
  XCircle,
  Activity,
  BarChart3,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface TimeAccuracyData {
  type: string;
  estimated: number;
  actual: number;
  accuracy: number;
}

interface ProductivityHeatmap {
  hour: number;
  day: string;
  value: number;
}

export default function IntelligenceReports() {
  // Time Accuracy Data
  const [timeAccuracyData] = useState<TimeAccuracyData[]>([
    { type: 'Exam Prep', estimated: 8, actual: 7.5, accuracy: 94 },
    { type: 'Essays', estimated: 6, actual: 7, accuracy: 86 },
    { type: 'Problem Sets', estimated: 3, actual: 3.2, accuracy: 94 },
    { type: 'Reading', estimated: 1.5, actual: 1.3, accuracy: 87 },
    { type: 'Projects', estimated: 12, actual: 14, accuracy: 86 },
    { type: 'Lab Reports', estimated: 4, actual: 3.8, accuracy: 95 },
  ]);

  // Productivity Heatmap (hour of day, 0-23)
  const [productivityData] = useState([
    { hour: 8, value: 7.5 },
    { hour: 9, value: 9.2 },
    { hour: 10, value: 8.8 },
    { hour: 11, value: 7.0 },
    { hour: 12, value: 4.5 },
    { hour: 13, value: 5.2 },
    { hour: 14, value: 6.8 },
    { hour: 15, value: 7.5 },
    { hour: 16, value: 8.0 },
    { hour: 17, value: 7.2 },
    { hour: 18, value: 5.5 },
    { hour: 19, value: 6.8 },
    { hour: 20, value: 7.5 },
    { hour: 21, value: 6.0 },
  ]);

  // Weekly Performance
  const [weeklyData] = useState([
    { day: 'Mon', completed: 4, missed: 0, onTime: 100 },
    { day: 'Tue', completed: 3, missed: 1, onTime: 75 },
    { day: 'Wed', completed: 5, missed: 0, onTime: 100 },
    { day: 'Thu', completed: 4, missed: 1, onTime: 80 },
    { day: 'Fri', completed: 3, missed: 0, onTime: 100 },
  ]);

  // Stats
  const stats = {
    missionSuccessRate: 89,
    timeSaved: 47,
    averageAccuracy: 90,
    totalMissions: 45,
    streak: 12,
  };

  // Danger Patterns
  const dangerPatterns = [
    {
      pattern: 'Friday afternoon sessions',
      impact: 'high',
      description: '67% abort rate. Schedule important work earlier.',
      recommendation: 'Move critical tasks to Tuesday-Thursday mornings',
    },
    {
      pattern: 'Back-to-back problem sets',
      impact: 'medium',
      description: 'Mental fatigue after 1st session reduces quality.',
      recommendation: 'Add 30min breaks between technical work',
    },
    {
      pattern: 'Post-lunch reading',
      impact: 'low',
      description: 'Slightly lower retention rate (12% below average).',
      recommendation: 'Keep reading sessions light or move to morning',
    },
  ];

  // AI Recommendations
  const recommendations = [
    {
      title: 'Shift Deep Work Earlier',
      confidence: 94,
      reasoning: 'Your focus peaks 9-11am. Currently scheduling heavy work at 2pm.',
      impact: '+2.5h effective work time per week',
      icon: <TrendingUp className="w-5 h-5" />,
    },
    {
      title: 'Batch Technical Assignments',
      confidence: 87,
      reasoning: 'Switching between problem sets and essays reduces efficiency by 23%.',
      impact: '+3h saved on context switching',
      icon: <Zap className="w-5 h-5" />,
    },
    {
      title: 'Add Buffer Sessions',
      confidence: 91,
      reasoning: 'Projects average 17% over estimated time. Buffer prevents cascade delays.',
      impact: 'Reduce missed deadlines by 40%',
      icon: <Target className="w-5 h-5" />,
    },
  ];

  const getImpactColor = (impact: string) => {
    if (impact === 'high') return 'text-red-400';
    if (impact === 'medium') return 'text-orange-400';
    return 'text-yellow-400';
  };

  const getProductivityColor = (value: number) => {
    if (value >= 8) return '#10B981'; // Green
    if (value >= 6) return '#06B6D4'; // Cyan
    if (value >= 4) return '#F59E0B'; // Orange
    return '#EF4444'; // Red
  };

  const formatHour = (hour: number) => {
    if (hour === 0) return '12AM';
    if (hour < 12) return `${hour}AM`;
    if (hour === 12) return '12PM';
    return `${hour - 12}PM`;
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
            <div className="flex items-center gap-3">
              <Brain className="w-10 h-10 text-[#06B6D4]" />
              <div>
                <h1 className="text-4xl font-bold text-white">Intelligence Reports</h1>
                <p className="text-white/60">AI learning analysis and optimization insights</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="glass-panel px-4 py-2 rounded-xl hover:bg-white/10 transition-all flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#06B6D4]" />
                <span className="text-white text-sm">Email Report</span>
              </button>
              <button className="glass-panel px-4 py-2 rounded-xl hover:bg-white/10 transition-all flex items-center gap-2">
                <Download className="w-4 h-4 text-[#06B6D4]" />
                <span className="text-white text-sm">Export</span>
              </button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="glass-panel p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-white/60 text-sm">Success Rate</span>
              </div>
              <div className="text-3xl font-bold text-white">{stats.missionSuccessRate}%</div>
            </div>

            <div className="glass-panel p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-[#06B6D4]" />
                <span className="text-white/60 text-sm">Time Saved</span>
              </div>
              <div className="text-3xl font-bold text-[#06B6D4]">{stats.timeSaved}h</div>
            </div>

            <div className="glass-panel p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-[#6B46C1]" />
                <span className="text-white/60 text-sm">Accuracy</span>
              </div>
              <div className="text-3xl font-bold text-[#6B46C1]">{stats.averageAccuracy}%</div>
            </div>

            <div className="glass-panel p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-[#F59E0B]" />
                <span className="text-white/60 text-sm">Total Missions</span>
              </div>
              <div className="text-3xl font-bold text-white">{stats.totalMissions}</div>
            </div>

            <div className="glass-panel p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-[#F59E0B]" />
                <span className="text-white/60 text-sm">Day Streak</span>
              </div>
              <div className="text-3xl font-bold text-[#F59E0B]">{stats.streak}</div>
            </div>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Time Accuracy Chart */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-6 rounded-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-6 h-6 text-[#06B6D4]" />
                  <h2 className="text-xl font-bold text-white">Time Estimation Accuracy</h2>
                </div>
                <span className="text-[#06B6D4] text-sm font-semibold">90% Average</span>
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={timeAccuracyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    dataKey="type"
                    stroke="rgba(255,255,255,0.6)"
                    tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.6)"
                    tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                    label={{ value: 'Hours', angle: -90, position: 'insideLeft', fill: 'rgba(255,255,255,0.6)' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(10, 14, 26, 0.95)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                  />
                  <Bar dataKey="estimated" fill="#06B6D4" name="Estimated" />
                  <Bar dataKey="actual" fill="#6B46C1" name="Actual" />
                </BarChart>
              </ResponsiveContainer>

              <div className="mt-4 text-center">
                <p className="text-white/60 text-sm">
                  AI learns from each completed task to improve future estimates
                </p>
              </div>
            </motion.div>

            {/* Weekly Performance */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-6 rounded-2xl mt-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-6 h-6 text-green-400" />
                <h2 className="text-xl font-bold text-white">Weekly Performance</h2>
              </div>

              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    dataKey="day"
                    stroke="rgba(255,255,255,0.6)"
                    tick={{ fill: 'rgba(255,255,255,0.6)' }}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.6)"
                    tick={{ fill: 'rgba(255,255,255,0.6)' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(10, 14, 26, 0.95)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                  />
                  <Bar dataKey="completed" fill="#10B981" name="Completed" />
                  <Bar dataKey="missed" fill="#EF4444" name="Missed" />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Optimal Windows */}
          <div>
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-6 rounded-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-6 h-6 text-[#06B6D4]" />
                <h2 className="text-xl font-bold text-white">Optimal Windows</h2>
              </div>

              <div className="space-y-2">
                {productivityData.map((item) => (
                  <div key={item.hour} className="flex items-center gap-3">
                    <span className="text-white/60 text-sm w-12">
                      {formatHour(item.hour)}
                    </span>
                    <div className="flex-1 h-8 bg-white/5 rounded-lg overflow-hidden">
                      <motion.div
                        className="h-full rounded-lg"
                        style={{ backgroundColor: getProductivityColor(item.value) }}
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.value / 10) * 100}%` }}
                        transition={{ duration: 1, delay: 0.1 }}
                      />
                    </div>
                    <span className="text-white text-sm font-semibold w-8">
                      {item.value.toFixed(1)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-white/60">Peak Hours</span>
                  <span className="text-green-400 font-semibold">9-10am, 4-5pm</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/60">Low Energy</span>
                  <span className="text-red-400 font-semibold">12-1pm, 6pm</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Danger Patterns */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 glass-panel p-6 rounded-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="w-6 h-6 text-red-400" />
            <h2 className="text-xl font-bold text-white">Identified Risk Patterns</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {dangerPatterns.map((pattern, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white/5 rounded-xl p-5 border border-white/10"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-sm font-semibold capitalize ${getImpactColor(pattern.impact)}`}>
                    {pattern.impact} Impact
                  </span>
                  <AlertTriangle className={`w-4 h-4 ${getImpactColor(pattern.impact)}`} />
                </div>
                <h3 className="text-white font-semibold mb-2">{pattern.pattern}</h3>
                <p className="text-white/60 text-sm mb-3">{pattern.description}</p>
                <div className="bg-[#06B6D4]/10 rounded-lg p-3 border border-[#06B6D4]/20">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-[#06B6D4] flex-shrink-0 mt-0.5" />
                    <p className="text-[#06B6D4] text-xs">{pattern.recommendation}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Recommendations */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 glass-panel p-6 rounded-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-[#6B46C1]" />
            <h2 className="text-xl font-bold text-white">AI Optimization Recommendations</h2>
          </div>

          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <motion.div
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 * index }}
                className="bg-gradient-to-r from-[#06B6D4]/10 to-[#6B46C1]/10 rounded-xl p-5 border border-[#06B6D4]/20"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#06B6D4]/20 flex items-center justify-center text-[#06B6D4] flex-shrink-0">
                    {rec.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white font-bold">{rec.title}</h3>
                      <span className="text-[#06B6D4] text-sm font-semibold">
                        {rec.confidence}% confidence
                      </span>
                    </div>
                    <p className="text-white/80 text-sm mb-3">{rec.reasoning}</p>
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 text-sm font-semibold">
                        {rec.impact}
                      </span>
                    </div>
                  </div>
                  <button className="px-4 py-2 rounded-lg bg-[#06B6D4]/20 text-[#06B6D4] text-sm font-semibold hover:bg-[#06B6D4]/30 transition-all">
                    Apply
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Integration Options */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Weekly Report */}
          <div className="glass-panel p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Mail className="w-6 h-6 text-[#06B6D4]" />
              <h3 className="text-white font-bold">Weekly Report</h3>
            </div>
            <p className="text-white/60 text-sm mb-4">
              Receive detailed analytics and insights every Sunday evening
            </p>
            <button className="w-full px-4 py-2 rounded-lg bg-[#06B6D4]/20 text-[#06B6D4] text-sm font-semibold hover:bg-[#06B6D4]/30 transition-all">
              Configure Email
            </button>
          </div>

          {/* Export Calendar */}
          <div className="glass-panel p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-6 h-6 text-[#6B46C1]" />
              <h3 className="text-white font-bold">Export Schedule</h3>
            </div>
            <p className="text-white/60 text-sm mb-4">
              Sync your optimized schedule to Google Calendar, iCal, or Outlook
            </p>
            <button className="w-full px-4 py-2 rounded-lg bg-[#6B46C1]/20 text-[#6B46C1] text-sm font-semibold hover:bg-[#6B46C1]/30 transition-all">
              Export .ics
            </button>
          </div>

          {/* LMS Integration */}
          <div className="glass-panel p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-6 h-6 text-[#F59E0B]" />
              <h3 className="text-white font-bold">LMS Integration</h3>
            </div>
            <p className="text-white/60 text-sm mb-4">
              Auto-import assignments from Canvas, Blackboard, or Moodle
            </p>
            <button className="w-full px-4 py-2 rounded-lg bg-[#F59E0B]/20 text-[#F59E0B] text-sm font-semibold hover:bg-[#F59E0B]/30 transition-all">
              Connect LMS
            </button>
          </div>
        </motion.div>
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

