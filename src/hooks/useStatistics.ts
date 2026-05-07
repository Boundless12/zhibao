import { useState, useCallback } from 'react';
import { DailyStats } from '../types';
import { getDailyStats, saveDailyStats, addSession } from '../services/storage';
import { getTodayDate, getWeekStart } from '../utils/time';

interface UseStatisticsReturn {
  dailyStats: Record<string, DailyStats>;
  todayStats: DailyStats | null;
  loading: boolean;
  recordSession: (elapsedMs: number, completed: boolean) => Promise<void>;
  refreshStats: () => Promise<void>;
}

function createEmptyDailyStats(date: string): DailyStats {
  return {
    date,
    totalSittingMinutes: 0,
    breakCount: 0,
    sessionCount: 0,
    completedIntervals: 0,
    maxSittingMinutes: 0,
    averageSittingMinutes: 0,
  };
}

export function useStatistics(): UseStatisticsReturn {
  const [dailyStats, setDailyStats] = useState<Record<string, DailyStats>>({});
  const [todayStats, setTodayStats] = useState<DailyStats | null>(null);
  const [loading, setLoading] = useState(false);

  const refreshStats = useCallback(async () => {
    setLoading(true);
    const stats = await getDailyStats();
    setDailyStats(stats);
    const today = getTodayDate();
    setTodayStats(stats[today] || null);
    setLoading(false);
  }, []);

  const recordSession = useCallback(
    async (elapsedMs: number, completed: boolean) => {
      const minutes = Math.round(elapsedMs / 60000);
      const today = getTodayDate();

      const stats = await getDailyStats();
      const current = stats[today] || createEmptyDailyStats(today);

      const updated: DailyStats = {
        ...current,
        totalSittingMinutes: current.totalSittingMinutes + minutes,
        breakCount: current.breakCount + 1,
        sessionCount: current.sessionCount + 1,
        completedIntervals: current.completedIntervals + (completed ? 1 : 0),
        maxSittingMinutes: Math.max(current.maxSittingMinutes, minutes),
        averageSittingMinutes: Math.round(
          (current.totalSittingMinutes + minutes) / (current.sessionCount + 1),
        ),
      };

      stats[today] = updated;
      await saveDailyStats(stats);
      setDailyStats({ ...stats });
      setTodayStats(updated);

      // Record session
      await addSession({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        startTimestamp: Date.now() - elapsedMs,
        endTimestamp: Date.now(),
        targetDurationMs: 45 * 60 * 1000,
        actualDurationMs: elapsedMs,
        status: completed ? 'completed' : 'interrupted',
      });
    },
    [],
  );

  return {
    dailyStats,
    todayStats,
    loading,
    recordSession,
    refreshStats,
  };
}
