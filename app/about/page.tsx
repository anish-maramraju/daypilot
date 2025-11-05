'use client';

import { motion } from 'framer-motion';
import { Rocket, Heart, Zap, Users, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import SpaceBackground from '../components/SpaceBackground';

export default function AboutPage() {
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
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="inline-block mb-6"
            >
              <Rocket className="w-20 h-20 text-[#06B6D4]" />
            </motion.div>
            <h1 className="text-5xl font-bold text-white mb-4">About DayPilot</h1>
            <p className="text-xl text-white/70">
              Helping students navigate their time through deep space
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-8 md:p-12 mb-8">
            <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              DayPilot was born from a simple realization: college students spend more time
              planning what to study than actually studying. We built an AI-powered scheduling
              assistant that does the planning for you, so you can focus on what matters.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              Our AI learns your energy patterns, understands your deadlines, and creates
              optimal study schedules that actually work with your life. No more decision
              fatigue, no more procrastination paralysis—just a clear path forward.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[
              {
                icon: Heart,
                title: 'Student-Centered',
                description: 'Built by students, for students. We understand the chaos of college life.',
                color: '#EF4444',
              },
              {
                icon: Zap,
                title: 'AI-Powered',
                description: 'Advanced machine learning adapts to your unique patterns and preferences.',
                color: '#10B981',
              },
              {
                icon: Users,
                title: 'Community-Driven',
                description: 'Thousands of students helping each other succeed through shared insights.',
                color: '#8B5CF6',
              },
              {
                icon: Rocket,
                title: 'Always Improving',
                description: 'Continuous updates based on user feedback and latest AI research.',
                color: '#06B6D4',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="glass-panel rounded-2xl p-6"
              >
                <div
                  className="w-14 h-14 rounded-xl mb-4 flex items-center justify-center"
                  style={{ background: `${item.color}30` }}
                >
                  <item.icon className="w-8 h-8" style={{ color: item.color }} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/70">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="glass-panel rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Join the Journey</h2>
            <p className="text-lg text-white/70 mb-8">
              Ready to transform how you manage your time?
            </p>
            <Link
              href="/auth/signup"
              className="inline-block px-8 py-4 rounded-xl font-bold text-lg text-white"
              style={{
                background: 'linear-gradient(135deg, #06B6D4 0%, #6B46C1 100%)',
              }}
            >
              Get Started Free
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

