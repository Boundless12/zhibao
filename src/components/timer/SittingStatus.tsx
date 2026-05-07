import { View, Text, StyleSheet } from 'react-native';
import { Colors, FontSize, LineHeight, Radius, Spacing } from '../../constants/theme';
import { TimerStatus } from '../../types';

interface SittingStatusProps {
  status: TimerStatus;
  totalSittingMinutes: number;
  breakCount: number;
}

export function SittingStatus({ status, totalSittingMinutes, breakCount }: SittingStatusProps) {
  const getMessage = () => {
    if (status === 'idle') {
      return '点击"开始计时"，让至宝守护您的健康';
    }
    if (status === 'running') {
      return '请保持正确坐姿，背部挺直';
    }
    if (status === 'expired') {
      return '久坐伤身，快起来走走！拉伸一下，做几个提肛运动';
    }
    if (status === 'resting') {
      return '舒展一下身体，接杯水，看看远方';
    }
    return '';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.message}>{getMessage()}</Text>
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{totalSittingMinutes}</Text>
          <Text style={styles.statLabel}>今日坐姿(分钟)</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{breakCount}</Text>
          <Text style={styles.statLabel}>已活动次数</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  message: {
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    ...{
      shadowColor: Colors.shadow,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 1,
      shadowRadius: 4,
      elevation: 1,
    },
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: FontSize.h2,
    fontWeight: '700',
    color: Colors.text,
  },
  statLabel: {
    fontSize: FontSize.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  divider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.md,
  },
});
