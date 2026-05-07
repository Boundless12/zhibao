import { View, StyleSheet, ViewProps } from 'react-native';
import { Colors, Radius, Shadow, Spacing } from '../../constants/theme';

interface CardProps extends ViewProps {
  padded?: boolean;
}

export function Card({ style, padded = true, children, ...props }: CardProps) {
  return (
    <View
      style={[styles.card, padded && styles.padded, style]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    ...Shadow.card,
  },
  padded: {
    padding: Spacing.lg,
  },
});
