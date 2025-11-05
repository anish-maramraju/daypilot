'use client';

import { motion } from 'framer-motion';
import {
  Brain,
  Calendar,
  MessageSquare,
  Radar,
  TrendingUp,
  Zap,
  Clock,
  Target,
  FileText,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import Link from 'next/link';
import SpaceBackground from '../components/SpaceBackground';

export default function FeaturesPage() {
  const features = [
    {
      icon: MessageSquare,
      title: 'AI Chat Scheduler',
      description: 'Chat with AI to instantly create optimized study schedules. Just tell it what you need to do.',
      color: '#06B6D4',
      highlights: ['Natural language', 'Instant scheduling', 'Context-aware'],
    },
    {
      icon: Brain,
      title: 'Smart Time Estimation',
      description: 'AI accurately predicts how long tasks will take based on your historical performance.',
      color: '#8B5CF6',
      highlights: ['Learns from you', 'Type-specific', 'Confidence scores'],
    },
    {
      icon: Radar,
      title: 'Deadline Radar',
      description: 'Visualize all assignments as objects in space. See what\'s approaching before it\'s too late.',
      color: '#10B981',
      highlights: ['Visual clarity', 'Priority zones', 'Interactive'],
    },
    {
      icon: Calendar,
      title: 'Adaptive Scheduling',
      description: 'Plans change. AI instantly reschedules when you\'re running late or have unexpected free time.',
      color: '#EF4444',
      highlights: ['Real-time updates', 'Conflict resolution', 'Buffer management'],
    },
    {
      icon: FileText,
      title: 'Syllabus Parser',
      description: 'Upload your syllabus and AI extracts all assignments and deadlines automatically.',
      color: '#F59E0B',
      highlights: ['Bulk import', 'Date extraction', 'Smart parsing'],
    },
    {
      icon: TrendingUp,
      title: 'Performance Analytics',
      description: 'Track accuracy, productivity patterns, and see how AI is helping you improve.',
      color: '#3B82F6',
      highlights: ['Time accuracy', 'Success rate', 'Insights'],
    },
    {
      icon: Clock,
      title: 'Energy Optimization',
      description: 'Schedule hard tasks when you\'re naturally most focused based on your patterns.',
      color: '#EC4899',
      highlights: ['Circadian sync', 'Pattern learning', 'Peak performance'],
    },
    {
      icon: Target,
      title: 'Priority Scoring',
      description: 'AI calculates urgency × importance × difficulty to ensure you work on what matters.',
      color: '#14B8A6',
      highlights: ['Smart prioritization', 'Auto-sorting', 'Risk alerts'],
    },
  ];

  return (
    <div className="min-h-screen">
      <SpaceBackground />

      <div className="relative z-10 container mx-auto px-4 py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <Zap className="w-20 h-20 text-[#10B981]" />
            </motion.div>
            <h1 className="text-5xl font-bold text-white mb-4">Powerful Features</h1>
            <p className="text-xl text-white/70">
              Everything you need to master your schedule
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-panel rounded-2xl p-6 cursor-pointer group"
              >
                <div
                  className="w-14 h-14 rounded-xl mb-4 flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ background: `${feature.color}30` }}
                >
                  <feature.icon className="w-8 h-8" style={{ color: feature.color }} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/70 mb-4">{feature.description}</p>
                <div className="flex flex-wrap gap-2">
                  {feature.highlights.map((highlight, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/80"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* How It Works */}
          <div className="glass-panel rounded-3xl p-8 md:p-12 mb-8">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">How It Works</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: '1', title: 'Add Assignments', desc: 'Upload syllabus or chat with AI' },
                { step: '2', title: 'AI Analyzes', desc: 'Learns your patterns and constraints' },
                { step: '3', title: 'Get Schedule', desc: 'Receive optimized daily plan' },
                { step: '4', title: 'Adapt & Learn', desc: 'AI improves as you work' },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#10B981] flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white">
                    {item.step}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-sm text-white/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="glass-panel rounded-3xl p-8 md:p-12 text-center">
            <CheckCircle2 className="w-16 h-16 text-[#10B981] mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Experience the Difference?
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Join students who've saved 10+ hours per week
            </p>
            <Link
              href="/auth/signup"
              className="inline-block px-8 py-4 rounded-xl font-bold text-lg text-white"
              style={{
                background: 'linear-gradient(135deg, #10B981 0%, #06B6D4 100%)',
              }}
            >
              Start Free Today
            </Link>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .glass-panel {
          background: rgba(10, 14, 26, 0.7);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
}

