import { useState, useCallback } from 'react';
import {
  getOrbitalPatterns,
  getBestLaunchHours,
  getLaunchWindows,
  generateRecommendedWindows,
  type OrbitalPattern,
  type LaunchWindow,
} from '../lib/supabase';

interface UseOrbitalPatternsReturn {
  patterns: OrbitalPattern[] | null;
  bestHours: OrbitalPattern[] | null;
  launchWindows: LaunchWindow[] | null;
  isLoading: boolean;
  error: Error | null;
  loadPatterns: (pilotId: string) => Promise<void>;
  loadBestHours: (pilotId: string, limit?: number) => Promise<void>;
  loadLaunchWindows: (pilotId: string, date?: Date) => Promise<void>;
  generateWindows: (pilotId: string, date?: Date) => Promise<void>;
  clearError: () => void;
}

/**
 * Custom hook for managing orbital patterns and launch windows
 * Handles AI-learned productivity patterns and recommended focus times
 */
export function useOrbitalPatterns(): UseOrbitalPatternsReturn {
  const [patterns, setPatterns] = useState<OrbitalPattern[] | null>(null);
  const [bestHours, setBestHours] = useState<OrbitalPattern[] | null>(null);
  const [launchWindows, setLaunchWindows] = useState<LaunchWindow[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * Loads all orbital patterns for a pilot
   * Shows productivity trends for each hour of the day
   */
  const loadPatterns = useCallback(async (pilotId: string): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error: patternsError } = await getOrbitalPatterns(pilotId);

      if (patternsError) {
        setError(patternsError);
        return;
      }

      setPatterns(data);
    } catch (err) {
      const error = err as Error;
      setError(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Loads the best performing hours for a pilot
   * Useful for showing "optimal focus times"
   */
  const loadBestHours = useCallback(
    async (pilotId: string, limit: number = 3): Promise<void> => {
      setIsLoading(true);
      setError(null);

      try {
        const { data, error: bestHoursError } = await getBestLaunchHours(
          pilotId,
          limit
        );

        if (bestHoursError) {
          setError(bestHoursError);
          return;
        }

        setBestHours(data);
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
   * Loads launch windows for a specific date
   */
  const loadLaunchWindows = useCallback(
    async (pilotId: string, date?: Date): Promise<void> => {
      setIsLoading(true);
      setError(null);

      try {
        const { data, error: windowsError } = await getLaunchWindows(
          pilotId,
          date
        );

        if (windowsError) {
          setError(windowsError);
          return;
        }

        setLaunchWindows(data);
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
   * Generates AI-recommended launch windows based on orbital patterns
   */
  const generateWindows = useCallback(
    async (pilotId: string, date?: Date): Promise<void> => {
      setIsLoading(true);
      setError(null);

      try {
        const { data, error: generateError } = await generateRecommendedWindows(
          pilotId,
          date
        );

        if (generateError) {
          setError(generateError);
          return;
        }

        // Merge with existing windows
        setLaunchWindows((prev) => {
          if (!prev) return data;
          if (!data) return prev;
          return [...data, ...prev];
        });
      } catch (err) {
        const error = err as Error;
        setError(error);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  return {
    patterns,
    bestHours,
    launchWindows,
    isLoading,
    error,
    loadPatterns,
    loadBestHours,
    loadLaunchWindows,
    generateWindows,
    clearError,
  };
}

