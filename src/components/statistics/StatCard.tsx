import { View, Text, StyleSheet } from 'react-native';
import { Colors, FontSize, Radius, Shadow, Spacing } from '../../constants/theme';

interface StatCardProps {
  value: string | number;
  label: string;
  color?: string;
}

export function StatCard({ value, label, color = Colors.primary }: StatCardProps) {
  return (
    <View style={[styles.card, { borderTopColor: color }]}>
      <Text style={[styles.value, { color }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderTopWidth: 3,
    padding: Spacing.md,
    alignItems: 'center',
    ...Shadow.subtle,
  },
  value: {
    fontSize: FontSize.h2,
    fontWeight: '700',
  },
  label: {
    fontSize: FontSize.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
});
