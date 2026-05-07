export const DefaultSettings = {
  sittingIntervalMinutes: 45,
  extendMinutes: 5,
  dailyBreakGoal: 8,
  notificationsEnabled: true,
  soundEnabled: true,
  vibrationEnabled: true,
} as const;

export const SittingIntervalOptions = [15, 30, 45, 60, 90, 120];

export const ExtendMinutesOptions = [3, 5, 10];

export const StorageKeys = {
  SETTINGS: '@zhibao/settings',
  TIMER_STATE: '@zhibao/timer/state',
  SESSIONS: '@zhibao/sessions',
  STATS_DAILY: '@zhibao/stats/daily',
  TIPS_FAVORITES: '@zhibao/tips/favorites',
} as const;
