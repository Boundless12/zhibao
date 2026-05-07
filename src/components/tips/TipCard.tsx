import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Card } from '../ui/Card';
import { HealthTip } from '../../types';
import { CategoryMap } from '../../constants/categories';
import { Colors, FontSize, LineHeight, Radius, Spacing } from '../../constants/theme';

interface TipCardProps {
  tip: HealthTip;
}

export function TipCard({ tip }: TipCardProps) {
  const router = useRouter();
  const category = CategoryMap[tip.category];
  const categoryColor = category?.color || Colors.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => router.push(`/tips/${tip.id}`)}
    >
      <Card style={styles.card}>
        <View style={[styles.categoryIndicator, { backgroundColor: categoryColor }]} />
        <View style={styles.content}>
          <View style={styles.categoryRow}>
            <Text style={styles.categoryIcon}>{category?.icon}</Text>
            <Text style={[styles.categoryLabel, { color: categoryColor }]}>
              {category?.label}
            </Text>
            <Text style={styles.readTime}>{tip.readMinutes}分钟阅读</Text>
          </View>
          <Text style={styles.title}>{tip.title}</Text>
          <Text style={styles.summary} numberOfLines={2}>
            {tip.summary}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 0,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    overflow: 'hidden',
  },
  categoryIndicator: {
    width: 4,
    borderTopLeftRadius: Radius.lg,
    borderBottomLeftRadius: Radius.lg,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  categoryIcon: {
    fontSize: 14,
    marginRight: Spacing.xs,
  },
  categoryLabel: {
    fontSize: FontSize.caption,
    fontWeight: '600',
  },
  readTime: {
    fontSize: FontSize.caption,
    color: Colors.textSecondary,
    marginLeft: 'auto',
  },
  title: {
    fontSize: FontSize.h3,
    fontWeight: '600',
    lineHeight: LineHeight.h3,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  summary: {
    fontSize: FontSize.small,
    lineHeight: LineHeight.small,
    color: Colors.textSecondary,
  },
});
