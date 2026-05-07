import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { Colors, FontSize, Radius, Spacing } from '../../constants/theme';

interface DailyChartProps {
  data: { label: string; minutes: number }[];
}

export function DailyChart({ data }: DailyChartProps) {
  const maxMinutes = Math.max(...data.map((d) => d.minutes), 1);
  const barWidth = 32;
  const chartHeight = 120;
  const gap = 16;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>今日各时段坐姿</Text>
      <View style={styles.chart}>
        <Svg
          width={data.length * (barWidth + gap) - gap}
          height={chartHeight}
        >
          {data.map((item, i) => {
            const barHeight = (item.minutes / maxMinutes) * (chartHeight - 20);
            const x = i * (barWidth + gap);
            const y = chartHeight - barHeight - 20;

            return (
              <Rect
                key={i}
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx={Radius.sm}
                fill={item.minutes > 0 ? Colors.primary : Colors.border}
                opacity={item.minutes > 0 ? 0.6 + (barHeight / chartHeight) * 0.4 : 0.3}
              />
            );
          })}
        </Svg>
      </View>
      <View style={styles.labels}>
        {data.map((item, i) => (
          <Text
            key={i}
            style={[
              styles.label,
              { width: barWidth },
            ]}
          >
            {item.label}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.body,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  chart: {
    alignItems: 'center',
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: Spacing.sm,
  },
  label: {
    fontSize: FontSize.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
