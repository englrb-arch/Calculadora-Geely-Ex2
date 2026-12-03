import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { AppText } from './AppText';
import { colors, minTouchSize, radius, spacing, type ColorToken } from './theme/tokens';

type Variant = 'primary' | 'secondary' | 'danger';

export type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: Variant;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

const variants: Record<Variant, { container: ViewStyle; text: ColorToken }> = {
  primary: { container: { backgroundColor: colors.primary }, text: 'onPrimary' },
  secondary: {
    container: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 },
    text: 'text',
  },
  danger: { container: { borderColor: colors.danger, borderWidth: 1 }, text: 'danger' },
};

export function Button({
  label,
  variant = 'primary',
  loading = false,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const inactive = Boolean(disabled) || loading;
  const textColor = variants[variant].text;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      {...props}
      style={({ pressed }) => [
        styles.base,
        variants[variant].container,
        inactive && styles.inactive,
        pressed && styles.pressed,
        style,
      ]}>
      {loading && <ActivityIndicator size="small" color={colors[textColor]} />}
      <AppText variant="subtitle" color={textColor}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: minTouchSize,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
  },
  inactive: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.8,
  },
});
