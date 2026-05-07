import { View, Text, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { Colors, FontSize, Radius, Spacing } from '../../constants/theme';

interface SettingsRowProps {
  label: string;
  description?: string;
  type?: 'switch' | 'picker' | 'button';
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  onPress?: () => void;
  rightText?: string;
}

export function SettingsRow({
  label,
  description,
  type = 'button',
  value,
  onValueChange,
  onPress,
  rightText,
}: SettingsRowProps) {
  const content = (
    <View style={styles.row}>
      <View style={styles.left}>
        <Text style={styles.label}>{label}</Text>
        {description && <Text style={styles.description}>{description}</Text>}
      </View>
      {type === 'switch' && onValueChange && (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: Colors.border, true: Colors.primary + '60' }}
          thumbColor={value ? Colors.primary : Colors.card}
        />
      )}
      {type === 'button' && rightText && (
        <Text style={styles.rightText}>{rightText}</Text>
      )}
      {type === 'picker' && rightText && (
        <View style={styles.picker}>
          <Text style={styles.rightText}>{rightText}</Text>
          <Text style={styles.chevron}>›</Text>
        </View>
      )}
    </View>
  );

  if (type === 'switch') {
    return <View style={styles.container}>{content}</View>;
  }

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.6}
    >
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flex: 1,
    marginRight: Spacing.md,
  },
  label: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
  description: {
    fontSize: FontSize.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  rightText: {
    fontSize: FontSize.small,
    color: Colors.textSecondary,
  },
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  chevron: {
    fontSize: FontSize.h2,
    color: Colors.textSecondary,
  },
});
