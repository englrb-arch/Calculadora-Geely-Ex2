import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from './AppText';
import { colors, minTouchSize, radius, spacing, typography } from './theme/tokens';

export type TextFieldProps = TextInputProps & {
  label: string;
  hint?: string;
  error?: string;
};

export function TextField({ label, hint, error, style, ...props }: TextFieldProps) {
  const helper = error ?? hint;

  return (
    <View style={styles.container}>
      <AppText variant="caption" color="textMuted">
        {label}
      </AppText>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={helper}
        placeholderTextColor={colors.textMuted}
        {...props}
        style={[styles.input, error !== undefined && styles.inputError, style]}
      />
      {helper !== undefined && (
        <AppText
          variant="caption"
          color={error !== undefined ? 'danger' : 'textMuted'}
          accessibilityLiveRegion={error !== undefined ? 'polite' : 'none'}>
          {helper}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  input: {
    ...typography.body,
    minHeight: minTouchSize,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
  },
  inputError: {
    borderColor: colors.danger,
  },
});
