import { ScrollView, StyleSheet, type ScrollViewProps } from 'react-native';

import { colors, spacing } from './theme/tokens';

/** Scrollable screen for forms and long content. */
export function ScrollScreen({ style, contentContainerStyle, ...props }: ScrollViewProps) {
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      {...props}
      style={[styles.screen, style]}
      contentContainerStyle={[styles.content, contentContainerStyle]}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    // Lets centered empty/error states fill the screen.
    flexGrow: 1,
    gap: spacing.md,
    padding: spacing.md,
  },
});
