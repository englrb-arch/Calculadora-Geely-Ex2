import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { formatCurrency, formatMonth, formatNumber } from '@/shared/lib/format';
import { AppText, Card, colors, spacing } from '@/shared/ui';

import type { MonthlyTotals } from '../domain/metrics';

export type MonthlyCostChartProps = {
  /** Chronological; only the most recent `maxMonths` are shown. */
  months: readonly MonthlyTotals[];
  maxMonths?: number;
};

const barHeight = 12;
const segmentGap = 2;
const endRadius = 4;

/**
 * Stacked horizontal bars of energy and other expenses per month. Every figure is also written
 * as text, so the chart doubles as its own table for screen readers and color-blind users.
 */
export function MonthlyCostChart({ months, maxMonths = 6 }: MonthlyCostChartProps) {
  const { t } = useTranslation();
  const shown = months.slice(-maxMonths);
  const maxTotal = Math.max(...shown.map((month) => month.totalCostCents), 1);

  return (
    <Card>
      <AppText variant="subtitle" accessibilityRole="header">
        {t('dashboard.monthlyTitle')}
      </AppText>
      <AppText variant="caption" color="textMuted">
        {t('dashboard.monthlySubtitle', { count: shown.length })}
      </AppText>

      <View style={styles.legend}>
        <LegendItem color={colors.series1} label={t('dashboard.legendEnergy')} />
        <LegendItem color={colors.series2} label={t('dashboard.legendOther')} />
      </View>

      {shown.map((month) => {
        const total = formatCurrency(month.totalCostCents);
        const energyWidth = (month.energyCostCents / maxTotal) * 100;
        const otherWidth = (month.otherExpensesCents / maxTotal) * 100;
        const lastSegment = month.otherExpensesCents > 0 ? 'other' : 'energy';
        return (
          <View
            key={month.month}
            accessible
            accessibilityLabel={t('dashboard.monthlyRow', {
              month: formatMonth(month.month),
              total,
              energy: formatCurrency(month.energyCostCents),
              other: formatCurrency(month.otherExpensesCents),
              km: formatNumber(month.distanceKm),
            })}
            style={styles.row}>
            <View style={styles.rowText}>
              <AppText variant="caption">{formatMonth(month.month)}</AppText>
              <AppText variant="caption" color="textMuted">
                {t('dashboard.km', { value: formatNumber(month.distanceKm) })}
              </AppText>
              <AppText variant="caption" style={styles.total}>
                {total}
              </AppText>
            </View>
            <View style={styles.track}>
              {month.energyCostCents > 0 && (
                <View
                  style={[
                    styles.segment,
                    { width: `${energyWidth}%`, backgroundColor: colors.series1 },
                    lastSegment === 'energy' && styles.dataEnd,
                  ]}
                />
              )}
              {month.otherExpensesCents > 0 && (
                <View
                  style={[
                    styles.segment,
                    { width: `${otherWidth}%`, backgroundColor: colors.series2 },
                    styles.dataEnd,
                  ]}
                />
              )}
            </View>
          </View>
        );
      })}
    </Card>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.swatch, { backgroundColor: color }]} />
      <AppText variant="caption">{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  swatch: {
    width: 12,
    height: 12,
    borderRadius: 3,
  },
  row: {
    gap: spacing.xs,
    paddingVertical: spacing.xs,
  },
  rowText: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  total: {
    marginLeft: 'auto',
  },
  track: {
    flexDirection: 'row',
    gap: segmentGap,
    height: barHeight,
  },
  segment: {
    height: barHeight,
  },
  // Rounded only at the end of the data, square at the baseline.
  dataEnd: {
    borderTopRightRadius: endRadius,
    borderBottomRightRadius: endRadius,
  },
});
