// ============ Timer ============

export type TimerStatus = 'idle' | 'running' | 'expired' | 'resting';

export interface TimerSession {
  id: string;
  startTimestamp: number;
  endTimestamp: number | null;
  targetDurationMs: number;
  actualDurationMs: number;
  status: TimerSessionStatus;
}

export type TimerSessionStatus = 'completed' | 'interrupted';

export interface TimerState {
  status: TimerStatus;
  remainingMs: number;
  elapsedMs: number;
  targetMs: number;
  sessionStartTimestamp: number;
  lastTickTimestamp: number;
}

// ============ Statistics ============

export interface DailyStats {
  date: string;
  totalSittingMinutes: number;
  breakCount: number;
  sessionCount: number;
  completedIntervals: number;
  maxSittingMinutes: number;
  averageSittingMinutes: number;
}

export interface WeeklyStats {
  weekStart: string;
  days: DailyStats[];
  weeklyTotalMinutes: number;
  weeklyAverageMinutes: number;
  bestDay: string;
}

// ============ Health Tips ============

export type TipCategory =
  | 'diet'
  | 'exercise'
  | 'lifestyle'
  | 'prevention'
  | 'knowledge'
  | 'symptom';

export interface TipCategoryMeta {
  id: TipCategory;
  label: string;
  icon: string;
  color: string;
}

export interface HealthTip {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: TipCategory;
  tags: string[];
  priority: number;
  createdAt: string;
  readMinutes: number;
}

// ============ Settings ============

export interface AppSettings {
  sittingIntervalMinutes: number;
  extendMinutes: number;
  dailyBreakGoal: number;
  notificationsEnabled: boolean;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  doNotDisturbStart?: string;
  doNotDisturbEnd?: string;
  firstLaunchDate: string;
  hasSeenOnboarding: boolean;
  lastSessionEndTimestamp: number | null;
}

// ============ Storage ============

export interface StorageSchema {
  'settings': AppSettings;
  'timer:state': TimerState;
  'sessions': TimerSession[];
  'stats:daily': Record<string, DailyStats>;
  'tips:favorites': string[];
}
