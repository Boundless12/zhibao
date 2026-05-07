let HapticsModule: any = null;
try {
  HapticsModule = require('expo-haptics');
} catch {}

function safeHaptic(fn: () => Promise<void>) {
  if (!HapticsModule) return;
  fn().catch(() => {});
}

export function lightTap() {
  safeHaptic(() =>
    HapticsModule.impactAsync(HapticsModule.ImpactFeedbackStyle.Light),
  );
}

export function mediumTap() {
  safeHaptic(() =>
    HapticsModule.impactAsync(HapticsModule.ImpactFeedbackStyle.Medium),
  );
}

export function heavyTap() {
  safeHaptic(() =>
    HapticsModule.impactAsync(HapticsModule.ImpactFeedbackStyle.Heavy),
  );
}

export function notificationSuccess() {
  safeHaptic(() =>
    HapticsModule.notificationAsync(
      HapticsModule.NotificationFeedbackType.Success,
    ),
  );
}

export function notificationWarning() {
  safeHaptic(() =>
    HapticsModule.notificationAsync(
      HapticsModule.NotificationFeedbackType.Warning,
    ),
  );
}

export function timerExpired() {
  safeHaptic(() =>
    HapticsModule.notificationAsync(
      HapticsModule.NotificationFeedbackType.Error,
    ),
  );
}
