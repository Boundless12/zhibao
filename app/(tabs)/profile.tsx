import { useState, useEffect, useCallback } from 'react';
import { View, ScrollView, Text, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SettingsRow } from '../../src/components/settings/SettingsRow';
import { PickerModal } from '../../src/components/ui/PickerModal';
import { Colors, FontSize, Spacing } from '../../src/constants/theme';
import { SittingIntervalOptions, ExtendMinutesOptions, DefaultSettings } from '../../src/constants/defaults';
import { getSettings, saveSettings, clearAllData } from '../../src/services/storage';
import { AppSettings } from '../../src/types';

const defaultSettings: AppSettings = {
  sittingIntervalMinutes: DefaultSettings.sittingIntervalMinutes,
  extendMinutes: DefaultSettings.extendMinutes,
  dailyBreakGoal: DefaultSettings.dailyBreakGoal,
  notificationsEnabled: DefaultSettings.notificationsEnabled,
  soundEnabled: DefaultSettings.soundEnabled,
  vibrationEnabled: DefaultSettings.vibrationEnabled,
  firstLaunchDate: new Date().toISOString().split('T')[0],
  hasSeenOnboarding: true,
  lastSessionEndTimestamp: null,
};

type PickerType = 'interval' | 'extend' | 'dailyGoal' | null;

export default function ProfileScreen() {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [activePicker, setActivePicker] = useState<PickerType>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const s = await getSettings();
    if (s) {
      setSettings(s);
    } else {
      await saveSettings(defaultSettings);
    }
  };

  const updateSetting = useCallback(
    async <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
      const updated = { ...settings, [key]: value };
      setSettings(updated);
      await saveSettings(updated);
    },
    [settings],
  );

  const handleClearData = () => {
    if (typeof window !== 'undefined' && 'confirm' in window) {
      // Web: use browser confirm dialog
      const confirmed = (window as any).confirm('确定要清除所有数据吗？此操作不可恢复。');
      if (confirmed) {
        clearAllData().then(() => {
          setSettings(defaultSettings);
          saveSettings(defaultSettings);
        });
      }
    } else {
      Alert.alert(
        '清除数据',
        '确定要清除所有数据吗？此操作不可恢复。',
        [
          { text: '取消' },
          {
            text: '确定清除',
            onPress: async () => {
              await clearAllData();
              setSettings(defaultSettings);
              await saveSettings(defaultSettings);
            },
          },
        ],
      );
    }
  };

  const getPickerOptions = () => {
    switch (activePicker) {
      case 'interval':
        return {
          title: '选择坐姿计时时长',
          options: SittingIntervalOptions.map((v) => ({
            label: `${v}分钟`,
            value: v,
          })),
          onSelect: (v: number) => updateSetting('sittingIntervalMinutes', v),
        };
      case 'extend':
        return {
          title: '选择延长时长',
          options: ExtendMinutesOptions.map((v) => ({
            label: `${v}分钟`,
            value: v,
          })),
          onSelect: (v: number) => updateSetting('extendMinutes', v),
        };
      case 'dailyGoal':
        return {
          title: '选择每日活动目标次数',
          options: [4, 6, 8, 10, 12].map((v) => ({
            label: `${v}次`,
            value: v,
          })),
          onSelect: (v: number) => updateSetting('dailyBreakGoal', v),
        };
      default:
        return null;
    }
  };

  const pickerData = getPickerOptions();
  const intervalLabel =
    SittingIntervalOptions.find((v) => v === settings.sittingIntervalMinutes)?.toString() +
    '分钟' || `${settings.sittingIntervalMinutes}分钟`;
  const extendLabel =
    ExtendMinutesOptions.find((v) => v === settings.extendMinutes)?.toString() +
    '分钟' || `${settings.extendMinutes}分钟`;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>设置</Text>
        </View>

        {/* Timer Settings */}
        <Text style={styles.sectionHeader}>定时器设置</Text>
        <View style={styles.section}>
          <SettingsRow
            label="坐姿间隔"
            description="每隔多久提醒起身活动"
            type="picker"
            rightText={intervalLabel}
            onPress={() => setActivePicker('interval')}
          />
          <SettingsRow
            label="延长计时"
            description={'点击「再坐一会儿」延长的时长'}
            type="picker"
            rightText={extendLabel}
            onPress={() => setActivePicker('extend')}
          />
          <SettingsRow
            label="每日目标"
            description="每日起身活动次数目标"
            type="picker"
            rightText={`${settings.dailyBreakGoal}次`}
            onPress={() => setActivePicker('dailyGoal')}
          />
        </View>

        {/* Notification Settings */}
        <Text style={styles.sectionHeader}>提醒设置</Text>
        <View style={styles.section}>
          <SettingsRow
            label="通知提醒"
            description="开启后定时器到期会发送通知"
            type="switch"
            value={settings.notificationsEnabled}
            onValueChange={(v) => updateSetting('notificationsEnabled', v)}
          />
          <SettingsRow
            label="声音"
            description="提醒时播放声音"
            type="switch"
            value={settings.soundEnabled}
            onValueChange={(v) => updateSetting('soundEnabled', v)}
          />
          <SettingsRow
            label="震动"
            description="提醒时震动"
            type="switch"
            value={settings.vibrationEnabled}
            onValueChange={(v) => updateSetting('vibrationEnabled', v)}
          />
        </View>

        {/* Data Management */}
        <Text style={styles.sectionHeader}>数据管理</Text>
        <View style={styles.section}>
          <SettingsRow
            label="清除所有数据"
            description="清除计时记录和统计数据"
            onPress={handleClearData}
          />
        </View>

        {/* About */}
        <Text style={styles.sectionHeader}>关于</Text>
        <View style={styles.section}>
          <SettingsRow label="应用名称" rightText="至宝" />
          <SettingsRow label="版本" rightText="1.0.0" />
          <SettingsRow
            label="说明"
            description="一款贴心的痔疮预防助手，定时提醒您勿久坐，守护您的健康。"
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>至宝 - 您的健康守护</Text>
        </View>
      </ScrollView>

      {/* Option Picker Modal */}
      {pickerData && (
        <PickerModal
          visible={activePicker !== null}
          title={pickerData.title}
          options={pickerData.options}
          onSelect={(value) => {
            pickerData.onSelect(value);
            setActivePicker(null);
          }}
          onCancel={() => setActivePicker(null)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.h1,
    fontWeight: '700',
    color: Colors.text,
  },
  sectionHeader: {
    fontSize: FontSize.small,
    fontWeight: '600',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  section: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    marginHorizontal: Spacing.lg,
    overflow: 'hidden',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  footerText: {
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    opacity: 0.6,
  },
});
