'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Bell,
  Palette,
  Clock,
  Moon,
  Sun,
  Volume2,
  LogOut,
  ArrowLeft,
  Save,
  Trash2,
} from 'lucide-react';
import Link from 'next/link';
import SpaceBackground from '../components/SpaceBackground';
import { supabase, signOut } from '../lib/supabase';

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  // Settings state
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    soundEffects: true,
    darkMode: true,
    energyPreference: 'dawn',
    workHoursStart: '08:00',
    workHoursEnd: '22:00',
    breakReminders: true,
    weekendScheduling: false,
  });

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push('/auth/login');
      } else {
        setUser(user);
      }
    });
  }, [router]);

  const handleSave = () => {
    setLoading(true);
    // Save to database
    setTimeout(() => {
      setLoading(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }, 1000);
  };

  const handleLogout = async () => {
    await signOut();
    router.push('/');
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

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-4xl">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-white mb-8">Settings</h1>

          {/* Profile Section */}
          <div className="glass-panel rounded-2xl p-6 mb-6">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <User className="w-6 h-6" />
              Profile
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-white/80 text-sm mb-2">Email</label>
                <div className="flex items-center gap-3 bg-white/5 border border-white/20 rounded-xl px-4 py-3">
                  <Mail className="w-5 h-5 text-white/40" />
                  <span className="text-white">{user.email}</span>
                </div>
              </div>
              <div>
                <label className="block text-white/80 text-sm mb-2">Callsign</label>
                <div className="flex items-center gap-3 bg-white/5 border border-white/20 rounded-xl px-4 py-3">
                  <User className="w-5 h-5 text-white/40" />
                  <span className="text-white">{user.user_metadata?.callsign || 'Pilot'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="glass-panel rounded-2xl p-6 mb-6">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Bell className="w-6 h-6" />
              Notifications
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Email Notifications</p>
                  <p className="text-white/60 text-sm">Receive schedule updates via email</p>
                </div>
                <button
                  onClick={() =>
                    setSettings({ ...settings, emailNotifications: !settings.emailNotifications })
                  }
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings.emailNotifications ? 'bg-[#10B981]' : 'bg-white/20'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      settings.emailNotifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Sound Effects</p>
                  <p className="text-white/60 text-sm">Play sounds for notifications</p>
                </div>
                <button
                  onClick={() => setSettings({ ...settings, soundEffects: !settings.soundEffects })}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings.soundEffects ? 'bg-[#10B981]' : 'bg-white/20'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      settings.soundEffects ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Break Reminders</p>
                  <p className="text-white/60 text-sm">Remind me to take breaks</p>
                </div>
                <button
                  onClick={() =>
                    setSettings({ ...settings, breakReminders: !settings.breakReminders })
                  }
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings.breakReminders ? 'bg-[#10B981]' : 'bg-white/20'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      settings.breakReminders ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Scheduling Preferences */}
          <div className="glass-panel rounded-2xl p-6 mb-6">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Clock className="w-6 h-6" />
              Scheduling Preferences
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-white/80 text-sm mb-2">Energy Preference</label>
                <select
                  value={settings.energyPreference}
                  onChange={(e) => setSettings({ ...settings, energyPreference: e.target.value })}
                  className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                >
                  <option value="dawn">🌅 Dawn (Morning Person)</option>
                  <option value="noon">☀️ Noon (Midday Peak)</option>
                  <option value="dusk">🌆 Dusk (Evening Person)</option>
                  <option value="night">🌙 Night (Night Owl)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/80 text-sm mb-2">Work Start</label>
                  <input
                    type="time"
                    value={settings.workHoursStart}
                    onChange={(e) =>
                      setSettings({ ...settings, workHoursStart: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                  />
                </div>
                <div>
                  <label className="block text-white/80 text-sm mb-2">Work End</label>
                  <input
                    type="time"
                    value={settings.workHoursEnd}
                    onChange={(e) => setSettings({ ...settings, workHoursEnd: e.target.value })}
                    className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Weekend Scheduling</p>
                  <p className="text-white/60 text-sm">Schedule study sessions on weekends</p>
                </div>
                <button
                  onClick={() =>
                    setSettings({ ...settings, weekendScheduling: !settings.weekendScheduling })
                  }
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings.weekendScheduling ? 'bg-[#10B981]' : 'bg-white/20'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      settings.weekendScheduling ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex-1 py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-50 transition-all hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #10B981 0%, #06B6D4 100%)',
              }}
            >
              <Save className="w-5 h-5" />
              {loading ? 'Saving...' : saved ? 'Saved!' : 'Save Changes'}
            </button>

            <button
              onClick={handleLogout}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 flex items-center gap-2 transition-all"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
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

