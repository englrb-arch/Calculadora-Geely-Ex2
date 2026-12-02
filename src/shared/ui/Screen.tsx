import { StyleSheet, View, type ViewProps } from 'react-native';

import { colors, spacing } from './theme/tokens';

export function Screen({ style, ...props }: ViewProps) {
  return <View {...props} style={[styles.container, style]} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },
});
