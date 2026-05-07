import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { Colors, FontSize, Radius, Spacing } from '../../constants/theme';

interface PickerOption {
  label: string;
  value: any;
}

interface PickerModalProps {
  visible: boolean;
  title: string;
  options: PickerOption[];
  onSelect: (value: any) => void;
  onCancel: () => void;
}

export function PickerModal({
  visible,
  title,
  options,
  onSelect,
  onCancel,
}: PickerModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.optionsList}>
            {options.map((opt, i) => (
              <TouchableOpacity
                key={i}
                style={styles.option}
                onPress={() => onSelect(opt.value)}
                activeOpacity={0.6}
              >
                <Text style={styles.optionText}>{opt.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onCancel}
            activeOpacity={0.6}
          >
            <Text style={styles.cancelText}>取消</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Platform.OS === 'web' ? Spacing.xl : 40,
  },
  container: {
    backgroundColor: Colors.card,
    borderRadius: Radius.xl,
    overflow: 'hidden',
  },
  title: {
    fontSize: FontSize.h3,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
    paddingVertical: Spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  optionsList: {
    maxHeight: 300,
  },
  option: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
    alignItems: 'center',
  },
  optionText: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
  cancelButton: {
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderTopWidth: 6,
    borderTopColor: Colors.background,
  },
  cancelText: {
    fontSize: FontSize.body,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
});
