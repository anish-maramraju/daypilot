'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  Settings, 
  Bell, 
  Rocket, 
  Plus,
  LogOut,
  Calendar,
  Target,
  TrendingUp
} from 'lucide-react';
import Link from 'next/link';
import SpaceBackground from '../components/SpaceBackground';
import AIChatScheduler from '../components/AIChatScheduler';
import AddScheduleModal from '../components/AddScheduleModal';
import MissionCommand from '../components/MissionCommand';
import { supabase } from '../lib/supabase';

export default function DashboardPage() {
  const router = useRouter();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [schedule, setSchedule] = useState<any>(null);

  useEffect(() => {
    // Check if user is authenticated
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push('/auth/login');
      } else {
        setUser(user);
      }
    });
  }, [router]);

  const handleScheduleCreated = (newSchedule: any) => {
    setSchedule(newSchedule);
    // Refresh MissionCommand to show new schedule
  };

  const handleAssignmentAdded = (assignment: any) => {
    console.log('New assignment added:', assignment);
    // In production, save to database and refresh schedule
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <SpaceBackground />
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SpaceBackground />

      <div className="relative z-10">
        {/* Top Navigation */}
        <nav className="border-b border-white/10 bg-[#0A0E1A]/80 backdrop-blur-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link href="/dashboard" className="flex items-center gap-2">
                <Rocket className="w-7 h-7 text-[#06B6D4]" />
                <span className="text-xl font-bold text-white">DayPilot</span>
              </Link>

              {/* Center - Quick Stats */}
              <div className="hidden md:flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#06B6D4]" />
                  <span className="text-white/80 text-sm">Today's Plan</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-[#10B981]" />
                  <span className="text-white/80 text-sm">5 Missions</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#8B5CF6]" />
                  <span className="text-white/80 text-sm">85% Complete</span>
                </div>
              </div>

              {/* Right - Actions */}
              <div className="flex items-center gap-3">
                <Link
                  href="/notifications"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors relative"
                >
                  <Bell className="w-5 h-5 text-white/80" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-[#EF4444] rounded-full"></span>
                </Link>

                <Link
                  href="/settings"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <Settings className="w-5 h-5 text-white/80" />
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-8">
          <MissionCommand />
        </div>

        {/* Floating AI Chat Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-8 right-8 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center z-40"
          style={{
            background: 'linear-gradient(135deg, #06B6D4 0%, #6B46C1 50%, #10B981 100%)',
          }}
        >
          <MessageSquare className="w-8 h-8 text-white" />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-[#06B6D4]/30 blur-xl"
          />
        </motion.button>

        {/* Floating Add Button */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsAddModalOpen(true)}
          className="fixed bottom-8 right-28 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center bg-[#10B981] z-40"
        >
          <Plus className="w-7 h-7 text-white" />
        </motion.button>

        {/* Modals */}
        <AIChatScheduler
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
          onScheduleCreated={handleScheduleCreated}
        />

        <AddScheduleModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={handleAssignmentAdded}
        />
      </div>
    </div>
  );
}

