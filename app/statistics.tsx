import { useState, useEffect, useMemo } from 'react';
import { View, ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { StatCard } from '../src/components/statistics/StatCard';
import { DailyChart } from '../src/components/statistics/DailyChart';
import { WeeklyChart } from '../src/components/statistics/WeeklyChart';
import { EmptyState } from '../src/components/ui/EmptyState';
import { useStatistics } from '../src/hooks/useStatistics';
import { Colors, FontSize, LineHeight, Radius, Spacing } from '../src/constants/theme';
import { getChineseWeekday, getTodayDate } from '../src/utils/time';

type Period = 'day' | 'week' | 'month';

export default function StatisticsScreen() {
  const router = useRouter();
  const { todayStats, dailyStats, refreshStats } = useStatistics();
  const [period, setPeriod] = useState<Period>('day');

  useEffect(() => {
    refreshStats();
  }, []);

  const weeklyData = useMemo(() => {
    const days = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const dateStr =
        d.getFullYear() +
        '-' +
        (d.getMonth() + 1).toString().padStart(2, '0') +
        '-' +
        d.getDate().toString().padStart(2, '0');
      const stats = dailyStats[dateStr];
      days.push({
        label: getChineseWeekday(d).replace('星期', ''),
        minutes: stats?.totalSittingMinutes || 0,
      });
    }
    return days;
  }, [dailyStats]);

  const dailyChartData = useMemo(() => {
    const periods = ['早', '中', '晚'];
    const today = getTodayDate();
    const stats = dailyStats[today];
    if (!stats || stats.sessionCount === 0) {
      return periods.map((label) => ({ label, minutes: 0 }));
    }
    // Roughly distribute: morning=30%, afternoon=40%, evening=30%
    const total = stats.totalSittingMinutes;
    return [
      { label: '早', minutes: Math.round(total * 0.3) },
      { label: '中', minutes: Math.round(total * 0.4) },
      { label: '晚', minutes: Math.round(total * 0.3) },
    ];
  }, [dailyStats]);

  const insights = useMemo(() => {
    const tips: string[] = [];
    if (todayStats) {
      if (todayStats.breakCount === 0) {
        tips.push('今日尚未起身活动，记得定时站起来走走');
      } else if (todayStats.breakCount >= 4) {
        tips.push('今日活动次数不错，继续保持！');
      }
      if (todayStats.maxSittingMinutes > 90) {
        tips.push(`今日最长连续坐姿达${todayStats.maxSittingMinutes}分钟，建议每45分钟活动一次`);
      }
    } else {
      tips.push('暂无数据，开始使用计时器吧');
    }
    if (tips.length === 0) {
      tips.push('保持良好习惯，预防胜于治疗');
    }
    return tips;
  }, [todayStats]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹ 返回</Text>
        </TouchableOpacity>
        <Text style={styles.title}>统计</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Period selector */}
      <View style={styles.periodSelector}>
        {(['day', 'week', 'month'] as Period[]).map((p) => (
          <TouchableOpacity
            key={p}
            style={[styles.periodTab, period === p && styles.periodTabActive]}
            onPress={() => setPeriod(p)}
          >
            <Text
              style={[
                styles.periodText,
                period === p && styles.periodTextActive,
              ]}
            >
              {p === 'day' ? '日' : p === 'week' ? '周' : '月'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary Stats */}
        <View style={styles.statsRow}>
          <StatCard
            value={todayStats?.totalSittingMinutes || 0}
            label="今日坐姿(分钟)"
            color={Colors.primary}
          />
          <View style={styles.statSpacer} />
          <StatCard
            value={todayStats?.breakCount || 0}
            label="已活动次数"
            color={Colors.secondary}
          />
          <View style={styles.statSpacer} />
          <StatCard
            value={todayStats?.maxSittingMinutes || 0}
            label="最长单次(分钟)"
            color={Colors.warning}
          />
        </View>

        {/* Charts */}
        {period === 'day' && <DailyChart data={dailyChartData} />}
        {period === 'week' && <WeeklyChart data={weeklyData} />}
        {period === 'month' && (
          <EmptyState
            icon="📊"
            title="月度统计即将上线"
            subtitle="敬请期待"
          />
        )}

        {/* Insights */}
        <View style={styles.insightsCard}>
          <Text style={styles.insightsTitle}>健康建议</Text>
          {insights.map((tip, i) => (
            <View key={i} style={styles.insightItem}>
              <Text style={styles.insightDot}>•</Text>
              <Text style={styles.insightText}>{tip}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  backButton: {
    fontSize: FontSize.body,
    color: Colors.primary,
    fontWeight: '600',
  },
  title: {
    fontSize: FontSize.h1,
    fontWeight: '700',
    color: Colors.text,
  },
  placeholder: {
    width: 50,
  },
  periodSelector: {
    flexDirection: 'row',
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.card,
    borderRadius: Radius.full,
    padding: 3,
    marginBottom: Spacing.lg,
  },
  periodTab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: Radius.full,
  },
  periodTabActive: {
    backgroundColor: Colors.primary,
  },
  periodText: {
    fontSize: FontSize.small,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  periodTextActive: {
    color: Colors.card,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl * 2,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  statSpacer: {
    width: Spacing.sm,
  },
  insightsCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
  },
  insightsTitle: {
    fontSize: FontSize.body,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  insightItem: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  insightDot: {
    fontSize: FontSize.body,
    color: Colors.primary,
    lineHeight: LineHeight.body,
  },
  insightText: {
    flex: 1,
    fontSize: FontSize.body,
    color: Colors.textSecondary,
    lineHeight: LineHeight.body,
  },
});
