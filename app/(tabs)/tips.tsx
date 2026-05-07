import { useState, useEffect, useMemo } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TipCategory } from '../../src/types';
import { TipCard } from '../../src/components/tips/TipCard';
import { TipCategoryFilter } from '../../src/components/tips/TipCategoryFilter';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { healthTips } from '../../src/data/tips';
import { Colors, FontSize, Spacing } from '../../src/constants/theme';

export default function TipsScreen() {
  const [selectedCategory, setSelectedCategory] = useState<TipCategory | 'all'>('all');

  const filteredTips = useMemo(() => {
    if (selectedCategory === 'all') return healthTips;
    return healthTips.filter((tip) => tip.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>健康常识</Text>
        <Text style={styles.subtitle}>预防痔疮，从了解开始</Text>
      </View>

      <TipCategoryFilter
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      <FlatList
        data={filteredTips}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TipCard tip={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="📚"
            title="该分类暂无内容"
            subtitle="请查看其他分类"
          />
        }
      />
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
  },
  title: {
    fontSize: FontSize.h1,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  list: {
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xxl,
  },
});
