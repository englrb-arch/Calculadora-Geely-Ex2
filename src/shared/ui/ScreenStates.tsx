import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button } from './Button';
import { EmptyState } from './EmptyState';
import { colors, spacing } from './theme/tokens';

export function LoadingState() {
  const { t } = useTranslation();
  return (
    <View style={styles.centered}>
      <ActivityIndicator
        size="large"
        color={colors.primary}
        accessibilityLabel={t('common.loading')}
      />
    </View>
  );
}

export type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
};

export function ErrorState({ title, message, onRetry }: ErrorStateProps) {
  const { t } = useTranslation();
  return (
    <EmptyState
      title={title ?? t('common.errorTitle')}
      message={message ?? t('common.errorMessage')}
      action={onRetry && <Button label={t('common.retry')} variant="secondary" onPress={onRetry} />}
    />
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
});
