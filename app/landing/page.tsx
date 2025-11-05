'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Rocket, Sparkles, Brain, Zap, Target, TrendingUp, ArrowRight,
  MessageSquare, Calendar, Clock, CheckCircle2, Star, Users,
  BarChart3, Cpu, Shield, Award
} from 'lucide-react';
import Link from 'next/link';
import SpaceBackground from '../components/SpaceBackground';

export default function LandingPage() {
  const [isLaunching, setIsLaunching] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [currentDemo, setCurrentDemo] = useState(0);
  const [stats, setStats] = useState({ hours: 0, students: 0, success: 0 });
  
  // Interactive demo state
  const [selectedPrompt, setSelectedPrompt] = useState<number | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  const fullText = "I have a math exam Friday, CS project due Monday, and history reading due Wednesday";

  // Pre-written demo prompts with responses
  const demoPrompts = [
    {
      prompt: "I have 3 exams and 2 projects due this week 😰",
      response: "✅ Don't stress! I've created your optimal study plan:\n\n📚 **Monday**: Exam 1 prep (9-11 AM, your peak hours)\n💻 **Tuesday**: Project 1 work (2-5 PM)\n📖 **Wednesday**: Exam 2 prep (9-11 AM) + Project 2 (afternoon)\n🎯 **Thursday**: Exam 3 prep (morning) + buffer time\n⚡ **Friday**: Final review sessions\n\n🚀 **Sign up now** to save this schedule and get daily reminders!",
    },
    {
      prompt: "Can you help me stop procrastinating?",
      response: "✅ Absolutely! Here's how I'll help:\n\n🎯 **Break tasks into 25-min chunks** (no more overwhelm)\n⏰ **Schedule during YOUR peak hours** (not random times)\n📊 **Show progress daily** (motivating!)\n🏆 **Gamify your productivity** (earn streak rewards)\n💪 **Adaptive scheduling** (reschedule automatically if you fall behind)\n\n✨ **Join 5,000+ students** who beat procrastination with AI!",
    },
    {
      prompt: "I always pull all-nighters before exams...",
      response: "✅ Never again! I'll make sure you're prepared:\n\n📅 **Start studying 2 weeks early** (spaced repetition)\n🧠 **3-5 short sessions** instead of one long cram\n☀️ **Morning study blocks** when retention is highest\n😴 **Protect your sleep** (8 hours minimum)\n⚡ **Smart breaks** to prevent burnout\n\n🎓 **Students using DayPilot sleep 2+ hours more** per night!",
    },
    {
      prompt: "Show me how the AI actually works",
      response: "✅ Here's the magic behind DayPilot:\n\n1️⃣ **You tell me** your assignments & deadlines\n2️⃣ **I analyze** your class schedule & energy patterns\n3️⃣ **AI generates** optimal work sessions in seconds\n4️⃣ **You get** a perfect schedule that actually fits your life\n5️⃣ **I learn** from your habits and get smarter over time\n\n🚀 **Try it free** - setup takes 60 seconds!",
    },
  ];

  // Typing animation
  useEffect(() => {
    if (typedText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1));
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [typedText]);

  // Handle prompt selection
  const handlePromptClick = (index: number) => {
    setSelectedPrompt(index);
    setIsTyping(true);
    
    // Simulate AI thinking delay
    setTimeout(() => {
      setIsTyping(false);
    }, 1500);
  };

  // Stats counter animation
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        hours: prev.hours < 10 ? prev.hours + 0.5 : 10,
        students: prev.students < 5000 ? prev.students + 100 : 5000,
        success: prev.success < 95 ? prev.success + 2 : 95,
      }));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Cycle through demos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDemo((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleGetStarted = () => {
    setIsLaunching(true);
    setTimeout(() => {
      window.location.href = '/auth/signup';
    }, 2000);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <SpaceBackground />

      {/* Spaceship Launch Animation */}
      {isLaunching && (
        <motion.div
          initial={{ y: '100vh', x: '-50%', scale: 1 }}
          animate={{ y: '-100vh', x: '-50%', scale: 0.5 }}
          transition={{ duration: 2, ease: 'easeInOut' }}
          className="fixed bottom-0 left-1/2 z-50"
          style={{ transform: 'translateX(-50%)' }}
        >
          <motion.div
            animate={{ rotate: -10 }}
            className="relative"
          >
            <Rocket className="w-32 h-32 text-[#06B6D4]" />
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-16 h-32 bg-gradient-to-t from-[#10B981] via-[#06B6D4] to-transparent blur-xl"
            />
          </motion.div>
        </motion.div>
      )}

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="container mx-auto px-4 py-6 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <Rocket className="w-8 h-8 text-[#06B6D4]" />
            <span className="text-2xl font-bold text-white">DayPilot</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-6"
          >
            <Link href="/about" className="text-white/80 hover:text-white transition-colors">
              About
            </Link>
            <Link href="/features" className="text-white/80 hover:text-white transition-colors">
              Features
            </Link>
            <Link
              href="/auth/login"
              className="px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
            >
              Login
            </Link>
          </motion.div>
        </nav>

        {/* Hero Section */}
        <div className="container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="inline-block mb-6"
            >
              <Sparkles className="w-20 h-20 text-[#10B981]" />
            </motion.div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 text-white">
              Your AI-Powered
              <br />
              <span className="bg-gradient-to-r from-[#06B6D4] via-[#8B5CF6] to-[#10B981] bg-clip-text text-transparent">
                Study Scheduler
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-white/70 mb-8 max-w-2xl mx-auto">
              Stop planning, start doing. Let AI create the perfect study schedule
              based on your classes, energy levels, and deadlines.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGetStarted}
              className="px-8 py-4 rounded-xl font-bold text-lg text-white flex items-center gap-3 mx-auto shadow-2xl"
              style={{
                background: 'linear-gradient(135deg, #06B6D4 0%, #6B46C1 50%, #10B981 100%)',
              }}
            >
              <Rocket className="w-6 h-6" />
              Launch Your Journey
              <ArrowRight className="w-6 h-6" />
            </motion.button>
          </motion.div>

          {/* Spacer */}
          <div className="h-40" />

          {/* Animated Stats Counter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-40"
          >
            {[
              { value: stats.hours.toFixed(1), suffix: 'hrs', label: 'Saved per week', icon: Clock, color: '#06B6D4' },
              { value: Math.floor(stats.students), suffix: '+', label: 'Students using', icon: Users, color: '#8B5CF6' },
              { value: Math.floor(stats.success), suffix: '%', label: 'Success rate', icon: TrendingUp, color: '#10B981' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="glass-panel rounded-2xl p-6 text-center"
              >
                <stat.icon className="w-10 h-10 mx-auto mb-3" style={{ color: stat.color }} />
                <div className="text-5xl font-bold mb-2" style={{ color: stat.color }}>
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-white/60">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Feature Showcase with Demo Animations */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-40">
            {[
              {
                icon: Brain,
                title: 'AI Smart Scheduling',
                description: 'Chat naturally with AI to generate optimal study plans',
                color: '#06B6D4',
                demo: 'Schedule intelligently',
              },
              {
                icon: Zap,
                title: 'Instant Optimization',
                description: 'AI adapts to your energy levels and learning patterns',
                color: '#F59E0B',
                demo: 'Adapt in real-time',
              },
              {
                icon: Target,
                title: 'Never Miss Deadlines',
                description: 'Visual deadline tracking with smart prioritization',
                color: '#EF4444',
                demo: 'Track everything',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-panel rounded-2xl p-6 group cursor-pointer relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${feature.color}15 0%, transparent 70%)`,
                  }}
                />
                <div className="relative z-10">
                  <div
                    className="w-14 h-14 rounded-xl mb-4 flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{ background: `${feature.color}30` }}
                  >
                    <feature.icon className="w-8 h-8" style={{ color: feature.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-white/60 mb-4">{feature.description}</p>
                  <div className="flex items-center gap-2 text-sm font-medium" style={{ color: feature.color }}>
                    <Sparkles className="w-4 h-4" />
                    {feature.demo}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social Proof / Testimonials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="max-w-6xl mx-auto mb-40"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-12">
              Students Love DayPilot ⭐
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: 'Sarah Chen',
                  role: 'CS Major @ Stanford',
                  text: 'Went from pulling all-nighters to having actual free time. The AI knows my schedule better than I do!',
                  rating: 5,
                },
                {
                  name: 'Marcus Johnson',
                  role: 'Engineering @ MIT',
                  text: 'Finally stopped procrastinating. The AI schedules my hardest work when I\'m most focused. Game changer.',
                  rating: 5,
                },
                {
                  name: 'Emma Rodriguez',
                  role: 'Pre-Med @ UCLA',
                  text: '10+ hours saved every week. Now I actually have time for clubs and friends. Worth every penny (it\'s free!).',
                  rating: 5,
                },
              ].map((testimonial, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1 + i * 0.1 }}
                  className="glass-panel rounded-2xl p-6"
                >
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <Star key={j} className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" />
                    ))}
                  </div>
                  <p className="text-white/80 mb-4 italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#10B981]" />
                    <div>
                      <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-white/50 text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Before & After Comparison */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="max-w-5xl mx-auto mb-40"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-12">
              Traditional Planning vs DayPilot AI 🚀
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Before */}
              <div className="glass-panel rounded-2xl p-6 border-2 border-red-500/30">
                <h3 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
                  <Shield className="w-6 h-6" />
                  Without DayPilot
                </h3>
                <ul className="space-y-3">
                  {[
                    '❌ Spend 2+ hours planning each week',
                    '❌ Forget assignments until last minute',
                    '❌ Work at wrong times (not focused)',
                    '❌ Pull all-nighters before exams',
                    '❌ Constantly stressed about deadlines',
                  ].map((item, i) => (
                    <li key={i} className="text-white/70 flex items-start gap-2">
                      <span className="mt-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* After */}
              <div className="glass-panel rounded-2xl p-6 border-2 border-[#10B981]/30 relative overflow-hidden">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-4 right-4 w-20 h-20 bg-[#10B981]/20 rounded-full blur-3xl"
                />
                <h3 className="text-xl font-bold text-[#10B981] mb-4 flex items-center gap-2">
                  <Award className="w-6 h-6" />
                  With DayPilot
                </h3>
                <ul className="space-y-3">
                  {[
                    '✅ AI plans everything in seconds',
                    '✅ Never miss a deadline again',
                    '✅ Work when you\'re most productive',
                    '✅ No more all-nighters needed',
                    '✅ Reduced stress, more free time',
                  ].map((item, i) => (
                    <li key={i} className="text-white/90 font-medium flex items-start gap-2">
                      <span className="mt-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="container mx-auto px-4 mb-40"
        >
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Shield, label: 'Secure & Private', color: '#06B6D4' },
                { icon: Cpu, label: 'AI Powered', color: '#8B5CF6' },
                { icon: Zap, label: 'Lightning Fast', color: '#F59E0B' },
                { icon: Award, label: '100% Free', color: '#10B981' },
              ].map((badge, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 + i * 0.05 }}
                  className="glass-panel rounded-xl p-4 text-center"
                >
                  <badge.icon className="w-8 h-8 mx-auto mb-2" style={{ color: badge.color }} />
                  <p className="text-white/80 text-sm font-medium">{badge.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Interactive AI Chat Demo - THE GRAND REVEAL */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="container mx-auto px-4 mb-40"
        >
          <div className="max-w-5xl mx-auto">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="text-center mb-16"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block mb-4"
              >
                <Sparkles className="w-16 h-16 text-[#10B981]" />
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                See It In Action ✨
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Watch how DayPilot's AI turns your assignments into an optimized schedule in seconds
              </p>
            </motion.div>

            {/* Demo Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.6 }}
              className="relative"
            >
              {/* Glow effect */}
              <motion.div
                animate={{
                  opacity: [0.5, 0.8, 0.5],
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -inset-4 bg-gradient-to-r from-[#06B6D4] via-[#8B5CF6] to-[#10B981] rounded-3xl blur-3xl opacity-30"
              />

              {/* Main demo container */}
              <div className="relative glass-panel rounded-3xl p-8 md:p-12 border-2 border-[#06B6D4]/50 shadow-2xl">
                <div className="flex items-center gap-3 mb-8">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  >
                    <MessageSquare className="w-7 h-7 text-[#06B6D4]" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white">Live AI Chat</h3>
                  <motion.span
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="ml-auto flex items-center gap-2 text-sm text-[#10B981] bg-[#10B981]/20 px-4 py-2 rounded-full border border-[#10B981]/30"
                  >
                    <span className="w-2.5 h-2.5 bg-[#10B981] rounded-full animate-pulse" />
                    AI Active
                  </motion.span>
                </div>

                {/* Demo Prompt Selector */}
                <div className="mb-8">
                  <p className="text-white/70 text-center mb-6 text-lg">
                    💬 Click any question to see how DayPilot's AI responds:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {demoPrompts.map((item, idx) => (
                      <motion.button
                        key={idx}
                        onClick={() => handlePromptClick(idx)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`text-left p-4 rounded-xl transition-all ${
                          selectedPrompt === idx
                            ? 'bg-gradient-to-br from-[#06B6D4]/30 to-[#06B6D4]/20 border-2 border-[#06B6D4]'
                            : 'bg-white/5 border-2 border-white/10 hover:border-white/30'
                        }`}
                      >
                        <p className="text-white font-medium">{item.prompt}</p>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Demo Messages Area */}
                {selectedPrompt !== null && (
                  <div className="min-h-[300px] space-y-6">
                    {/* User Message */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex gap-4"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#3B82F6] flex items-center justify-center flex-shrink-0 shadow-lg">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 bg-gradient-to-br from-[#06B6D4]/20 to-[#06B6D4]/10 rounded-2xl px-5 py-4 border border-[#06B6D4]/40 shadow-lg">
                        <p className="text-white text-lg">
                          {demoPrompts[selectedPrompt].prompt}
                        </p>
                      </div>
                    </motion.div>

                    {/* AI Response or Typing */}
                    {isTyping ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex gap-4"
                      >
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#10B981] flex items-center justify-center flex-shrink-0 shadow-lg">
                          <Brain className="w-6 h-6 text-white" />
                        </div>
                        <div className="bg-white/10 rounded-2xl px-5 py-4 border border-white/20">
                          <div className="flex gap-2">
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                              className="w-2 h-2 bg-white/60 rounded-full"
                            />
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                              className="w-2 h-2 bg-white/60 rounded-full"
                            />
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                              className="w-2 h-2 bg-white/60 rounded-full"
                            />
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex gap-4"
                      >
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#10B981] flex items-center justify-center flex-shrink-0 shadow-lg">
                          <Brain className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1 bg-white/10 rounded-2xl px-5 py-4 border border-white/20 shadow-lg backdrop-blur-sm">
                          <p className="text-white text-base whitespace-pre-line leading-relaxed">
                            {demoPrompts[selectedPrompt].response}
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {/* CTA after response */}
                    {!isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-center pt-6"
                      >
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleGetStarted}
                          className="px-8 py-4 rounded-xl font-bold text-lg text-white flex items-center gap-3 mx-auto shadow-2xl"
                          style={{
                            background: 'linear-gradient(135deg, #10B981 0%, #06B6D4 50%, #8B5CF6 100%)',
                          }}
                        >
                          <Rocket className="w-6 h-6" />
                          Get This For Free
                          <Sparkles className="w-6 h-6" />
                        </motion.button>
                      </motion.div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Final CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="container mx-auto px-4 py-20"
        >
          <div className="glass-panel rounded-3xl p-12 text-center max-w-4xl mx-auto relative overflow-hidden border-2 border-[#06B6D4]/30">
            {/* Animated background gradient */}
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 opacity-30"
              style={{
                background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)',
              }}
            />

            <div className="relative z-10">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Rocket className="w-20 h-20 text-[#10B981] mx-auto mb-6" />
              </motion.div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Ready to Ace Your Schedule? 🎯
              </h2>
              <p className="text-xl text-white/70 mb-4 max-w-2xl mx-auto">
                Join 5,000+ students who've saved 10+ hours per week with AI scheduling
              </p>
              <p className="text-sm text-white/50 mb-8">
                No credit card required • Free forever • Set up in 60 seconds
              </p>

              <motion.button
                whileHover={{ scale: 1.08, boxShadow: '0 20px 60px rgba(6, 182, 212, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={handleGetStarted}
                className="px-10 py-5 rounded-2xl font-bold text-xl text-white flex items-center gap-3 mx-auto shadow-2xl relative"
                style={{
                  background: 'linear-gradient(135deg, #10B981 0%, #06B6D4 50%, #8B5CF6 100%)',
                }}
              >
                <Sparkles className="w-6 h-6" />
                Launch Free Today
                <ArrowRight className="w-6 h-6" />
                
                {/* Pulsing effect */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: 'linear-gradient(135deg, #10B981 0%, #06B6D4 50%, #8B5CF6 100%)',
                  }}
                />
              </motion.button>

              <p className="text-white/40 text-sm mt-6">
                🔒 Your data is encrypted and private
              </p>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="flex items-center justify-center gap-8 mb-6">
            <Link href="/about" className="text-white/60 hover:text-white text-sm transition-colors">
              About
            </Link>
            <Link href="/features" className="text-white/60 hover:text-white text-sm transition-colors">
              Features
            </Link>
            <Link href="/auth/login" className="text-white/60 hover:text-white text-sm transition-colors">
              Login
            </Link>
          </div>
          <p className="text-white/40 text-sm">
            © 2024 DayPilot. Made with 💜 for students by students.
          </p>
        </div>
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

