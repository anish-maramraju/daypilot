import { useState, useCallback } from 'react';
import {
  recordMission,
  getPilotMissions,
  getPilotStats,
  type Mission,
  type RecordMissionData,
} from '../lib/supabase';

interface UseMissionReturn {
  missions: Mission[] | null;
  stats: {
    totalMissions: number;
    completedMissions: number;
    totalFocusTime: number;
    averageGravityDepth: number;
    completionRate: number;
  } | null;
  isLoading: boolean;
  error: Error | null;
  recordNewMission: (missionData: RecordMissionData) => Promise<boolean>;
  loadMissions: (pilotId: string, limit?: number) => Promise<void>;
  loadStats: (pilotId: string) => Promise<void>;
  clearError: () => void;
}

/**
 * Custom hook for managing missions
 * Handles loading missions, recording new missions, and fetching stats
 */
export function useMission(): UseMissionReturn {
  const [missions, setMissions] = useState<Mission[] | null>(null);
  const [stats, setStats] = useState<UseMissionReturn['stats']>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * Records a new mission to the database
   */
  const recordNewMission = useCallback(
    async (missionData: RecordMissionData): Promise<boolean> => {
      setIsLoading(true);
      setError(null);

      try {
        const { data, error: recordError } = await recordMission(missionData);

        if (recordError) {
          setError(recordError);
          return false;
        }

        // Optionally reload missions after recording
        if (data && missions) {
          setMissions([data, ...missions]);
        }

        return true;
      } catch (err) {
        const error = err as Error;
        setError(error);
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [missions]
  );

  /**
   * Loads missions for a pilot
   */
  const loadMissions = useCallback(
    async (pilotId: string, limit?: number): Promise<void> => {
      setIsLoading(true);
      setError(null);

      try {
        const { data, error: loadError } = await getPilotMissions(pilotId, limit);

        if (loadError) {
          setError(loadError);
          return;
        }

        setMissions(data);
      } catch (err) {
        const error = err as Error;
        setError(error);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  /**
   * Loads statistics for a pilot
   */
  const loadStats = useCallback(async (pilotId: string): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error: statsError } = await getPilotStats(pilotId);

      if (statsError) {
        setError(statsError);
        return;
      }

      setStats(data);
    } catch (err) {
      const error = err as Error;
      setError(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    missions,
    stats,
    isLoading,
    error,
    recordNewMission,
    loadMissions,
    loadStats,
    clearError,
  };
}

