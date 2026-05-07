import { Platform } from 'react-native';
import { StorageKeys } from '../constants/defaults';
import { AppSettings, TimerState, TimerSession, DailyStats } from '../types';

const isWeb = Platform.OS === 'web';

function getStorage(): Storage {
  if (isWeb) {
    return localStorage;
  }
  // On native, we use AsyncStorage but import it lazily
  throw new Error('Use getAsyncStorage for native');
}

let AsyncStorageModule: any = null;

async function getAsyncStorage() {
  if (!AsyncStorageModule) {
    try {
      AsyncStorageModule = require('@react-native-async-storage/async-storage');
    } catch {
      return null;
    }
  }
  return AsyncStorageModule;
}

async function getItem<T>(key: string): Promise<T | null> {
  try {
    if (isWeb) {
      const value = localStorage.getItem(key);
      if (value === null) return null;
      return JSON.parse(value) as T;
    }
    const store = await getAsyncStorage();
    if (!store) return null;
    const value = await store.getItem(key);
    if (value === null) return null;
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

async function setItem<T>(key: string, value: T): Promise<void> {
  try {
    if (isWeb) {
      localStorage.setItem(key, JSON.stringify(value));
      return;
    }
    const store = await getAsyncStorage();
    if (store) {
      await store.setItem(key, JSON.stringify(value));
    }
  } catch {}
}

async function removeItem(key: string): Promise<void> {
  try {
    if (isWeb) {
      localStorage.removeItem(key);
      return;
    }
    const store = await getAsyncStorage();
    if (store) {
      await store.removeItem(key);
    }
  } catch {}
}

// Settings
export async function getSettings(): Promise<AppSettings | null> {
  return getItem<AppSettings>(StorageKeys.SETTINGS);
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  return setItem(StorageKeys.SETTINGS, settings);
}

// Timer State
export async function getTimerState(): Promise<TimerState | null> {
  return getItem<TimerState>(StorageKeys.TIMER_STATE);
}

export async function saveTimerState(state: TimerState): Promise<void> {
  return setItem(StorageKeys.TIMER_STATE, state);
}

export async function clearTimerState(): Promise<void> {
  return removeItem(StorageKeys.TIMER_STATE);
}

// Sessions
export async function getSessions(): Promise<TimerSession[]> {
  const sessions = await getItem<TimerSession[]>(StorageKeys.SESSIONS);
  return sessions || [];
}

export async function addSession(session: TimerSession): Promise<void> {
  const sessions = await getSessions();
  sessions.push(session);
  const cutoff = Date.now() - 90 * 24 * 60 * 60 * 1000;
  const filtered = sessions.filter((s) => s.startTimestamp > cutoff);
  return setItem(StorageKeys.SESSIONS, filtered);
}

// Daily Stats
export async function getDailyStats(): Promise<Record<string, DailyStats>> {
  const stats = await getItem<Record<string, DailyStats>>(StorageKeys.STATS_DAILY);
  return stats || {};
}

export async function saveDailyStats(stats: Record<string, DailyStats>): Promise<void> {
  return setItem(StorageKeys.STATS_DAILY, stats);
}

// Favorites
export async function getFavorites(): Promise<string[]> {
  const favs = await getItem<string[]>(StorageKeys.TIPS_FAVORITES);
  return favs || [];
}

export async function toggleFavorite(tipId: string): Promise<boolean> {
  const favs = await getFavorites();
  const index = favs.indexOf(tipId);
  if (index >= 0) {
    favs.splice(index, 1);
    await setItem(StorageKeys.TIPS_FAVORITES, favs);
    return false;
  } else {
    favs.push(tipId);
    await setItem(StorageKeys.TIPS_FAVORITES, favs);
    return true;
  }
}

export async function clearAllData(): Promise<void> {
  const keys = Object.values(StorageKeys);
  for (const key of keys) {
    await removeItem(key);
  }
}
