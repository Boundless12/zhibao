import { View, StyleSheet } from 'react-native';
import { Button } from '../ui/Button';
import { TimerStatus } from '../../types';
import { Spacing } from '../../constants/theme';

interface TimerControlsProps {
  status: TimerStatus;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onExtend: () => void;
  onStandUp: () => void;
}

export function TimerControls({
  status,
  onStart,
  onPause,
  onResume,
  onReset,
  onExtend,
  onStandUp,
}: TimerControlsProps) {
  if (status === 'idle') {
    return (
      <View style={styles.container}>
        <View style={styles.row}>
          <Button title="开始计时" onPress={onStart} size="lg" />
        </View>
      </View>
    );
  }

  if (status === 'running') {
    return (
      <View style={styles.container}>
        <View style={styles.row}>
          <Button title="暂停" onPress={onPause} variant="outline" />
          <View style={styles.spacer} />
          <Button title="重置" onPress={onReset} variant="ghost" />
        </View>
      </View>
    );
  }

  if (status === 'expired') {
    return (
      <View style={styles.container}>
        <View style={styles.row}>
          <Button title="已起身活动" onPress={onStandUp} variant="primary" size="lg" />
        </View>
        <View style={styles.row}>
          <Button title="再坐一会儿" onPress={onExtend} variant="ghost" />
        </View>
      </View>
    );
  }

  if (status === 'resting') {
    return (
      <View style={styles.container}>
        <View style={styles.row}>
          <Button title="继续计时" onPress={onStart} variant="primary" size="lg" />
        </View>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spacer: {
    width: Spacing.md,
  },
});
