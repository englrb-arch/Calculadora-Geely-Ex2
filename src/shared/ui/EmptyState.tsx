import { StyleSheet, View, type ViewProps } from 'react-native';

import { AppText } from './AppText';
import { spacing } from './theme/tokens';

export type EmptyStateProps = ViewProps & {
  title: string;
  message: string;
};

export function EmptyState({ title, message, style, ...props }: EmptyStateProps) {
  return (
    <View {...props} style={[styles.container, style]}>
      <AppText variant="subtitle" accessibilityRole="header">
        {title}
      </AppText>
      <AppText color="textMuted" style={styles.message}>
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.lg,
  },
  message: {
    textAlign: 'center',
  },
});
