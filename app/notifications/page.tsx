'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  Info,
  Trash2,
  ArrowLeft,
  Clock,
  Calendar,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import SpaceBackground from '../components/SpaceBackground';
import { supabase } from '../lib/supabase';

export default function NotificationsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  // Mock notifications
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'deadline',
      icon: AlertTriangle,
      color: '#EF4444',
      title: 'Urgent: Math Exam in 24 hours',
      message: 'Your Calculus II exam is tomorrow at 2 PM. You have 3 study sessions scheduled.',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      read: false,
    },
    {
      id: '2',
      type: 'schedule',
      icon: Calendar,
      color: '#06B6D4',
      title: 'Schedule Updated',
      message: 'AI rescheduled your CS project session to 4 PM due to class conflict.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      read: false,
    },
    {
      id: '3',
      type: 'success',
      icon: CheckCircle2,
      color: '#10B981',
      title: 'Mission Completed! 🎉',
      message: 'You finished your Physics homework 30 minutes early. Great job!',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      read: true,
    },
    {
      id: '4',
      type: 'insight',
      icon: Zap,
      color: '#8B5CF6',
      title: 'AI Insight',
      message: 'You\'re most productive between 9-11 AM. Consider scheduling harder tasks then.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      read: true,
    },
    {
      id: '5',
      type: 'info',
      icon: Info,
      color: '#F59E0B',
      title: 'New Feature Available',
      message: 'Try our new Syllabus Parser to automatically import all your assignments!',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
      read: true,
    },
  ]);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push('/auth/login');
      } else {
        setUser(user);
      }
    });
  }, [router]);

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 1000 / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <SpaceBackground />
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen">
      <SpaceBackground />

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-3xl">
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
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Notifications</h1>
              <p className="text-white/60">
                {unreadCount} unread {unreadCount === 1 ? 'message' : 'messages'}
              </p>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
              >
                Mark all as read
              </button>
            )}
          </div>

          {/* Notifications List */}
          <div className="space-y-4">
            {notifications.length === 0 ? (
              <div className="glass-panel rounded-2xl p-12 text-center">
                <Bell className="w-16 h-16 text-white/40 mx-auto mb-4" />
                <p className="text-white/60">No notifications yet</p>
              </div>
            ) : (
              notifications.map((notification, i) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`glass-panel rounded-xl p-4 cursor-pointer transition-all hover:scale-[1.02] ${
                    !notification.read ? 'border-l-4' : ''
                  }`}
                  style={{
                    borderLeftColor: !notification.read ? notification.color : 'transparent',
                  }}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${notification.color}30` }}
                    >
                      <notification.icon
                        className="w-6 h-6"
                        style={{ color: notification.color }}
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="text-white font-semibold">{notification.title}</h3>
                        {!notification.read && (
                          <div className="w-2 h-2 rounded-full bg-[#06B6D4] flex-shrink-0 mt-2" />
                        )}
                      </div>
                      <p className="text-white/70 text-sm mb-2">{notification.message}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-white/40 text-xs">
                          <Clock className="w-3 h-3" />
                          {formatTimestamp(notification.timestamp)}
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(notification.id);
                          }}
                          className="text-red-400 hover:text-red-300 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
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

