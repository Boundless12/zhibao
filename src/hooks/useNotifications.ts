import { useState, useEffect, useCallback } from 'react';
import { Platform } from 'react-native';

let Notifications: any = null;

// Only import notifications on native platforms
if (Platform.OS !== 'web') {
  try {
    Notifications = require('expo-notifications');
    if (Notifications?.setNotificationHandler) {
      Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: false,
          shouldShowBanner: true,
          shouldShowList: true,
        }),
      });
    }
  } catch {}
}

interface UseNotificationsReturn {
  hasPermission: boolean;
  requestPermission: () => Promise<boolean>;
  scheduleBreakReminder: (triggerDate: Date) => Promise<string | null>;
  cancelReminder: (id: string) => Promise<void>;
  snoozeReminder: (minutes: number) => Promise<string | null>;
}

export function useNotifications(): UseNotificationsReturn {
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    checkPermission();
  }, []);

  const checkPermission = async () => {
    if (!Notifications) return;
    try {
      const status = await Notifications.getPermissionsAsync();
      setHasPermission(status.granted);
    } catch {}
  };

  const requestPermission = useCallback(async () => {
    if (!Notifications) return false;
    try {
      await Notifications.requestPermissionsAsync();
      return true;
    } catch {
      return false;
    }
  }, []);

  const scheduleBreakReminder = useCallback(
    async (_triggerDate: Date): Promise<string | null> => {
      return null;
    },
    [],
  );

  const cancelReminder = useCallback(async (_id: string) => {}, []);

  const snoozeReminder = useCallback(
    async (_minutes: number): Promise<string | null> => {
      return null;
    },
    [],
  );

  return {
    hasPermission,
    requestPermission,
    scheduleBreakReminder,
    cancelReminder,
    snoozeReminder,
  };
}
