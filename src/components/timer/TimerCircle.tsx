import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors, FontSize, Spacing } from '../../constants/theme';
import { formatTime } from '../../utils/time';

interface TimerCircleProps {
  remainingMs: number;
  targetMs: number;
  status: 'idle' | 'running' | 'expired' | 'resting';
}

export function TimerCircle({ remainingMs, targetMs, status }: TimerCircleProps) {
  const size = 240;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = targetMs > 0 ? remainingMs / targetMs : 1;
  const clampedProgress = Math.max(0, Math.min(1, progress));

  const getColor = () => {
    if (status === 'expired') return Colors.danger;
    if (clampedProgress > 0.6) return Colors.success;
    if (clampedProgress > 0.3) return Colors.warning;
    return Colors.danger;
  };

  const color = getColor();

  const getStatusText = () => {
    switch (status) {
      case 'idle':
        return '准备就绪';
      case 'running':
        return '坐姿计时中';
      case 'expired':
        return '该起身活动了！';
      case 'resting':
        return '休息中，活动一下';
    }
  };

  const strokeDashoffset = circumference * (1 - clampedProgress);

  return (
    <View style={styles.container}>
      <View style={styles.ring}>
        <Svg width={size} height={size}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={Colors.border}
            strokeWidth={strokeWidth}
          />
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </Svg>
        <View style={styles.centerContent}>
          <Text style={[styles.time, { color }]}>
            {status === 'idle'
              ? formatTime(targetMs)
              : formatTime(Math.max(0, remainingMs))}
          </Text>
          <Text style={styles.statusLabel}>{getStatusText()}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
  },
  ring: {
    width: 240,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerContent: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  time: {
    fontSize: 48,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  statusLabel: {
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
  },
});
