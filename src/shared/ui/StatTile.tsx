import { StyleSheet, View, type ViewProps } from 'react-native';

import { AppText } from './AppText';
import { colors, radius, spacing } from './theme/tokens';

export type StatTileProps = ViewProps & {
  label: string;
  value: string;
  caption?: string;
  /** The headline figure of a screen: larger value. */
  hero?: boolean;
};

/** A single headline number with its label; read by screen readers as one phrase. */
export function StatTile({ label, value, caption, hero = false, style, ...props }: StatTileProps) {
  return (
    <View
      accessible
      accessibilityLabel={[label, value, caption].filter(Boolean).join(', ')}
      {...props}
      style={[styles.tile, style]}>
      <AppText variant="caption" color="textMuted">
        {label}
      </AppText>
      <AppText variant={hero ? 'title' : 'subtitle'} style={hero && styles.heroValue}>
        {value}
      </AppText>
      {caption !== undefined && (
        <AppText variant="caption" color="textMuted">
          {caption}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    gap: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  heroValue: {
    fontSize: 32,
    lineHeight: 40,
  },
});
