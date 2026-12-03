import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { Button } from './Button';
import { spacing } from './theme/tokens';

export type ConfirmDeleteButtonProps = {
  label: string;
  confirmLabel: string;
  loading?: boolean;
  onConfirm: () => void;
};

/**
 * Delete button that asks for a second tap. Inline instead of a native alert, which does
 * nothing on the web.
 */
export function ConfirmDeleteButton({
  label,
  confirmLabel,
  loading = false,
  onConfirm,
}: ConfirmDeleteButtonProps) {
  const { t } = useTranslation();
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return <Button label={label} variant="danger" onPress={() => setConfirming(true)} />;
  }
  return (
    <View style={styles.row}>
      <Button
        style={styles.item}
        label={t('common.cancel')}
        variant="secondary"
        onPress={() => setConfirming(false)}
      />
      <Button
        style={styles.item}
        label={confirmLabel}
        variant="danger"
        loading={loading}
        onPress={onConfirm}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  item: {
    flex: 1,
  },
});
