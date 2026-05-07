import { useEffect, useCallback } from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, FontSize, Spacing, Radius } from '../../src/constants/theme';
import { TimerCircle } from '../../src/components/timer/TimerCircle';
import { TimerControls } from '../../src/components/timer/TimerControls';
import { SittingStatus } from '../../src/components/timer/SittingStatus';
import { useTimer } from '../../src/hooks/useTimer';
import { useStatistics } from '../../src/hooks/useStatistics';
import { useNotifications } from '../../src/hooks/useNotifications';
import { getGreeting } from '../../src/utils/time';

export default function HomeScreen() {
  const router = useRouter();
  const { todayStats, refreshStats, recordSession } = useStatistics();
  const { requestPermission } = useNotifications();

  const handleSessionComplete = useCallback(
    async (elapsedMs: number) => {
      await recordSession(elapsedMs, true);
    },
    [recordSession],
  );

  const timer = useTimer(undefined, handleSessionComplete);

  useEffect(() => {
    refreshStats();
    requestPermission();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()}，</Text>
            <Text style={styles.subtitle}>请注意保持正确坐姿哦</Text>
          </View>
          <Text
            style={styles.statisticsLink}
            onPress={() => router.push('/statistics')}
          >
            统计
          </Text>
        </View>

        <TimerCircle
          remainingMs={timer.remainingMs}
          targetMs={timer.targetMs}
          status={timer.status}
        />

        <TimerControls
          status={timer.status}
          onStart={timer.start}
          onPause={timer.pause}
          onResume={timer.resume}
          onReset={timer.reset}
          onExtend={timer.extend}
          onStandUp={timer.standUp}
        />

        <SittingStatus
          status={timer.status}
          totalSittingMinutes={todayStats?.totalSittingMinutes || 0}
          breakCount={todayStats?.breakCount || 0}
        />

        {timer.status === 'expired' && (
          <View style={styles.exerciseCard}>
            <Text style={styles.exerciseTitle}>微运动建议</Text>
            <View style={styles.exerciseItem}>
              <Text style={styles.exerciseIcon}>🧍</Text>
              <Text style={styles.exerciseText}>站起来，原地踏步1-2分钟</Text>
            </View>
            <View style={styles.exerciseItem}>
              <Text style={styles.exerciseIcon}>🙆</Text>
              <Text style={styles.exerciseText}>双手上举，拉伸腰背</Text>
            </View>
            <View style={styles.exerciseItem}>
              <Text style={styles.exerciseIcon}>🔄</Text>
              <Text style={styles.exerciseText}>转动腰部和颈部，缓解僵硬</Text>
            </View>
            <View style={styles.exerciseItem}>
              <Text style={styles.exerciseIcon}>💪</Text>
              <Text style={styles.exerciseText}>做10次提肛运动，促进血液循环</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  greeting: {
    fontSize: FontSize.h1,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  statisticsLink: {
    fontSize: FontSize.body,
    color: Colors.primary,
    fontWeight: '600',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.card,
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  exerciseCard: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  exerciseTitle: {
    fontSize: FontSize.h3,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  exerciseIcon: {
    fontSize: 24,
  },
  exerciseText: {
    fontSize: FontSize.body,
    color: Colors.text,
    flex: 1,
    lineHeight: 24,
  },
});
