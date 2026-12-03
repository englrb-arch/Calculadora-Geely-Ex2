import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { formatCurrency } from '@/shared/lib/format';
import { AppText, Button, Card, spacing } from '@/shared/ui';

import { compareWithCombustion, type CombustionReference } from '../domain/combustion';

export type CombustionComparisonCardProps = {
  distanceKm: number;
  electricCostCents: number;
  reference: CombustionReference | null;
  onConfigure: () => void;
};

export function CombustionComparisonCard({
  distanceKm,
  electricCostCents,
  reference,
  onConfigure,
}: CombustionComparisonCardProps) {
  const { t } = useTranslation();

  if (reference === null) {
    return (
      <Card>
        <AppText variant="subtitle" accessibilityRole="header">
          {t('dashboard.comparisonTitle')}
        </AppText>
        <AppText color="textMuted">{t('dashboard.comparisonNotSet')}</AppText>
        <Button
          label={t('dashboard.configureComparison')}
          variant="secondary"
          onPress={onConfigure}
        />
      </Card>
    );
  }

  const comparison = compareWithCombustion({ distanceKm, electricCostCents, reference });
  const saved = comparison.savingsCents >= 0;

  return (
    <Card>
      <AppText variant="subtitle" accessibilityRole="header">
        {t('dashboard.comparisonTitle')}
      </AppText>
      <Row
        label={t('dashboard.combustionCost')}
        value={formatCurrency(comparison.combustionCostCents)}
        detail={t('dashboard.perKm', {
          value: formatCurrency(comparison.combustionCostPerKmCents),
        })}
      />
      <Row
        label={t('dashboard.electricCost')}
        value={formatCurrency(electricCostCents)}
        detail={
          distanceKm > 0
            ? t('dashboard.perKm', { value: formatCurrency(electricCostCents / distanceKm) })
            : undefined
        }
      />
      <View accessible accessibilityLiveRegion="polite" style={[styles.row, styles.result]}>
        <AppText variant="subtitle">
          {saved ? t('dashboard.savings') : t('dashboard.extraCost')}
        </AppText>
        <AppText variant="subtitle" color={saved ? 'primary' : 'warning'}>
          {formatCurrency(Math.abs(comparison.savingsCents))}
        </AppText>
      </View>
      <AppText variant="caption" color="textMuted">
        {t('dashboard.comparisonNote')}
      </AppText>
    </Card>
  );
}

function Row({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <View accessible style={styles.row}>
      <View>
        <AppText color="textMuted">{label}</AppText>
        {detail !== undefined && (
          <AppText variant="caption" color="textMuted">
            {detail}
          </AppText>
        )}
      </View>
      <AppText>{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  result: {
    paddingTop: spacing.sm,
  },
});
