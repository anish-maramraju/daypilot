'use client';

import { useState, useEffect } from 'react';
import { Activity, TrendingUp, Clock, Target } from 'lucide-react';
import GravityWell from './GravityWell';
import { useMission } from '../hooks/useMission';
import { useOrbitalPatterns } from '../hooks/useOrbitalPatterns';
import type { RecordMissionData } from '../lib/supabase';

interface MissionControlProps {
  pilotId: string; // User's UUID from authentication
}

/**
 * Example component showing how to integrate GravityWell with Supabase
 * This demonstrates:
 * - Recording missions to the database
 * - Displaying statistics
 * - Showing best launch times
 * - Real-time mission tracking
 */
export default function MissionControl({ pilotId }: MissionControlProps) {
  const [showTimer, setShowTimer] = useState(false);
  const [duration, setDuration] = useState(25);
  const [missionStartTime, setMissionStartTime] = useState<Date | null>(null);
  
  const {
    stats,
    loadStats,
    recordNewMission,
    isLoading: missionLoading,
  } = useMission();

  const {
    bestHours,
    loadBestHours,
    isLoading: patternsLoading,
  } = useOrbitalPatterns();

  // Load data on mount
  useEffect(() => {
    loadStats(pilotId);
    loadBestHours(pilotId, 3);
  }, [pilotId, loadStats, loadBestHours]);

  const handleStartMission = () => {
    setMissionStartTime(new Date());
    setShowTimer(true);
  };

  const handleMissionComplete = async () => {
    setShowTimer(false);
    
    if (!missionStartTime) return;

    const endTime = new Date();
    const actualDuration = Math.round(
      (endTime.getTime() - missionStartTime.getTime()) / 1000 / 60
    );

    // Record the completed mission
    const missionData: RecordMissionData = {
      pilot_id: pilotId,
      planned_duration: duration,
      actual_duration: actualDuration,
      gravity_depth: 10, // Max depth since completed
      mission_type: 'focus',
      completed: true,
      launch_time: missionStartTime.toISOString(),
    };

    const success = await recordNewMission(missionData);
    
    if (success) {
      // Reload stats to show updated numbers
      await loadStats(pilotId);
      await loadBestHours(pilotId, 3);
    }

    setMissionStartTime(null);
  };

  const handleMissionAbort = async () => {
    setShowTimer(false);

    if (!missionStartTime) return;

    const abortTime = new Date();
    const actualDuration = Math.round(
      (abortTime.getTime() - missionStartTime.getTime()) / 1000 / 60
    );

    // Record the aborted mission
    const missionData: RecordMissionData = {
      pilot_id: pilotId,
      planned_duration: duration,
      actual_duration: actualDuration,
      gravity_depth: Math.min(actualDuration, 10), // Lower depth for aborted
      mission_type: 'focus',
      completed: false,
      launch_time: missionStartTime.toISOString(),
    };

    await recordNewMission(missionData);
    await loadStats(pilotId);
    await loadBestHours(pilotId, 3);

    setMissionStartTime(null);
  };

  const formatHour = (hour: number): string => {
    if (hour === 0) return '12:00 AM';
    if (hour < 12) return `${hour}:00 AM`;
    if (hour === 12) return '12:00 PM';
    return `${hour - 12}:00 PM`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0E1A] via-[#1a1f3a] to-[#0A0E1A] p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Mission Control
          </h1>
          <p className="text-white/60">
            Track your focus missions and optimize your productivity
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="glass-panel p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              <Activity className="w-5 h-5 text-[#06B6D4]" />
              <h3 className="text-white/80 text-sm font-medium">
                Total Missions
              </h3>
            </div>
            <p className="text-3xl font-bold text-white">
              {missionLoading ? '...' : stats?.totalMissions || 0}
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              <Target className="w-5 h-5 text-[#06B6D4]" />
              <h3 className="text-white/80 text-sm font-medium">
                Completion Rate
              </h3>
            </div>
            <p className="text-3xl font-bold text-white">
              {missionLoading ? '...' : `${Math.round(stats?.completionRate || 0)}%`}
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              <Clock className="w-5 h-5 text-[#06B6D4]" />
              <h3 className="text-white/80 text-sm font-medium">
                Total Focus Time
              </h3>
            </div>
            <p className="text-3xl font-bold text-white">
              {missionLoading ? '...' : `${Math.round((stats?.totalFocusTime || 0) / 60)}h`}
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp className="w-5 h-5 text-[#06B6D4]" />
              <h3 className="text-white/80 text-sm font-medium">
                Avg Gravity Depth
              </h3>
            </div>
            <p className="text-3xl font-bold text-white">
              {missionLoading ? '...' : (stats?.averageGravityDepth || 0).toFixed(1)}
            </p>
          </div>
        </div>

        {/* Best Launch Hours */}
        {bestHours && bestHours.length > 0 && (
          <div className="glass-panel p-8 rounded-2xl mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">
              🚀 Your Best Launch Hours
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {bestHours.map((pattern) => (
                <div
                  key={pattern.hour}
                  className="bg-white/5 p-6 rounded-xl border border-white/10"
                >
                  <div className="text-center">
                    <p className="text-4xl font-bold text-[#06B6D4] mb-2">
                      {formatHour(pattern.hour)}
                    </p>
                    <p className="text-white/60 text-sm mb-4">
                      {pattern.successful_launches} missions
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <div className="h-2 flex-1 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#06B6D4] to-[#6B46C1]"
                          style={{
                            width: `${(pattern.average_gravity / 10) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="text-white font-semibold">
                        {pattern.average_gravity.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Mission Launcher */}
        <div className="glass-panel p-8 rounded-2xl max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Launch New Mission
          </h2>
          
          <label className="block text-white/80 mb-4 text-center">
            Duration (minutes)
          </label>
          <input
            type="number"
            min="1"
            max="120"
            value={duration}
            onChange={(e) => setDuration(parseInt(e.target.value) || 25)}
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-center text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-[#06B6D4] mb-4"
          />
          
          <div className="flex gap-2 mb-6">
            {[15, 25, 45, 60].map((mins) => (
              <button
                key={mins}
                onClick={() => setDuration(mins)}
                className="flex-1 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
              >
                {mins}m
              </button>
            ))}
          </div>

          <button
            onClick={handleStartMission}
            disabled={missionLoading}
            className="w-full px-8 py-4 rounded-xl text-white font-bold text-lg transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: 'linear-gradient(135deg, #06B6D4 0%, #6B46C1 100%)',
              boxShadow: '0 10px 30px rgba(6, 182, 212, 0.3)',
            }}
          >
            {missionLoading ? 'Loading...' : 'LAUNCH MISSION'}
          </button>
        </div>
      </div>

      {/* Timer Overlay */}
      {showTimer && (
        <GravityWell
          duration={duration}
          onComplete={handleMissionComplete}
          onAbort={handleMissionAbort}
        />
      )}

      {/* Styles */}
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

