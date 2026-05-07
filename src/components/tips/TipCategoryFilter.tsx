import { ScrollView, TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { TipCategory } from '../../types';
import { TipCategories } from '../../constants/categories';
import { Colors, FontSize, Radius, Spacing } from '../../constants/theme';

interface TipCategoryFilterProps {
  selected: TipCategory | 'all';
  onSelect: (category: TipCategory | 'all') => void;
}

export function TipCategoryFilter({ selected, onSelect }: TipCategoryFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <TouchableOpacity
        style={[styles.chip, selected === 'all' && styles.chipSelected]}
        onPress={() => onSelect('all')}
        activeOpacity={0.7}
      >
        <Text style={[styles.chipText, selected === 'all' && styles.chipTextSelected]}>
          全部
        </Text>
      </TouchableOpacity>
      {TipCategories.map((cat) => (
        <TouchableOpacity
          key={cat.id}
          style={[
            styles.chip,
            selected === cat.id && { backgroundColor: cat.color + '20' },
            selected === cat.id && styles.chipSelected,
          ]}
          onPress={() => onSelect(cat.id)}
          activeOpacity={0.7}
        >
          <Text style={styles.chipIcon}>{cat.icon}</Text>
          <Text
            style={[
              styles.chipText,
              selected === cat.id && { color: cat.color },
            ]}
          >
            {cat.label}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.xs,
  },
  chipSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '15',
  },
  chipIcon: {
    fontSize: 14,
  },
  chipText: {
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: Colors.primary,
    fontWeight: '600',
  },
});
