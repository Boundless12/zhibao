import { useMemo } from 'react';
import { View, ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Markdown from 'react-native-markdown-display';
import { healthTips } from '../../src/data/tips';
import { CategoryMap } from '../../src/constants/categories';
import { Colors, FontSize, LineHeight, Radius, Spacing } from '../../src/constants/theme';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const markdownStyles: Record<string, any> = {
  body: {
    color: Colors.text,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  heading1: {
    fontSize: FontSize.h2,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  heading2: {
    fontSize: FontSize.h3,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
    marginTop: Spacing.md,
  },
  paragraph: {
    marginBottom: Spacing.md,
    lineHeight: LineHeight.body,
  },
  listItem: {
    marginBottom: Spacing.sm,
  },
  bulletList: {
    marginBottom: Spacing.md,
  },
  orderedList: {
    marginBottom: Spacing.md,
  },
  strong: {
    fontWeight: '700',
  },
};

export default function TipDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const tip = useMemo(
    () => healthTips.find((t) => t.id === id),
    [id],
  );

  if (!tip) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>未找到该内容</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backLink}>返回</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const category = CategoryMap[tip.category];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Back button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={styles.backIcon}>‹ 返回</Text>
        </TouchableOpacity>

        {/* Category badge */}
        {category && (
          <View style={[styles.categoryBadge, { backgroundColor: category.color + '20' }]}>
            <Text style={styles.categoryIcon}>{category.icon}</Text>
            <Text style={[styles.categoryLabel, { color: category.color }]}>
              {category.label}
            </Text>
          </View>
        )}

        {/* Title */}
        <Text style={styles.title}>{tip.title}</Text>

        {/* Meta */}
        <View style={styles.meta}>
          <Text style={styles.metaText}>{tip.createdAt}</Text>
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.metaText}>{tip.readMinutes}分钟阅读</Text>
        </View>

        {/* Content */}
        <View style={styles.markdownContainer}>
          <Markdown style={markdownStyles}>{tip.content}</Markdown>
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
  content: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl * 2,
  },
  backButton: {
    marginBottom: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  backIcon: {
    fontSize: FontSize.body,
    color: Colors.primary,
    fontWeight: '600',
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    marginBottom: Spacing.md,
    gap: Spacing.xs,
  },
  categoryIcon: {
    fontSize: 14,
  },
  categoryLabel: {
    fontSize: FontSize.caption,
    fontWeight: '600',
  },
  title: {
    fontSize: FontSize.h1,
    fontWeight: '700',
    lineHeight: LineHeight.h1,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  metaText: {
    fontSize: FontSize.small,
    color: Colors.textSecondary,
  },
  metaDot: {
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    marginHorizontal: Spacing.sm,
  },
  markdownContainer: {
    marginTop: Spacing.sm,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  backLink: {
    fontSize: FontSize.body,
    color: Colors.primary,
    fontWeight: '600',
  },
});
