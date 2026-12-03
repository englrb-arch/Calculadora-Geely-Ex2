import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { useExpenses } from '@/features/expenses';
import { useRecharges } from '@/features/recharges';
import { useVehicle, VehicleRequiredState } from '@/features/vehicle';
import { formatCurrency, formatNumber } from '@/shared/lib/format';
import {
  AppText,
  Button,
  EmptyState,
  ErrorState,
  LoadingState,
  spacing,
  StatTile,
} from '@/shared/ui';

import { computeMonthlyBreakdown, computeSummary } from '../domain/metrics';
import { useCombustionReference } from '../hooks/useCombustionReference';
import { CombustionComparisonCard } from './CombustionComparisonCard';
import { MonthlyCostChart } from './MonthlyCostChart';

export type DashboardOverviewProps = {
  onAddRecharge: () => void;
  onSetupVehicle: () => void;
  onOpenSettings: () => void;
};

/** Cost per km, consumption, monthly costs and the comparison with a combustion car. */
export function DashboardOverview({
  onAddRecharge,
  onSetupVehicle,
  onOpenSettings,
}: DashboardOverviewProps) {
  const { t } = useTranslation();
  const vehicle = useVehicle();
  const recharges = useRecharges();
  const expenses = useExpenses();
  const reference = useCombustionReference();
  const queries = [vehicle, recharges, expenses, reference];

  if (queries.some((query) => query.isPending)) return <LoadingState />;
  if (
    vehicle.isError ||
    recharges.isError ||
    expenses.isError ||
    reference.isError ||
    vehicle.data === undefined ||
    recharges.data === undefined ||
    expenses.data === undefined ||
    reference.data === undefined
  ) {
    return <ErrorState onRetry={() => queries.forEach((query) => void query.refetch())} />;
  }
  if (vehicle.data === null) return <VehicleRequiredState onSetupVehicle={onSetupVehicle} />;
  if (recharges.data.length === 0) {
    return (
      <EmptyState
        title={t('dashboard.emptyTitle')}
        message={t('dashboard.emptyMessage')}
        action={<Button label={t('dashboard.addRecharge')} onPress={onAddRecharge} />}
      />
    );
  }

  const input = {
    initialOdometerKm: vehicle.data.initialOdometerKm,
    recharges: recharges.data,
    expenses: expenses.data,
  };
  const summary = computeSummary(input);
  const months = computeMonthlyBreakdown(input);

  const perKm = (cents: number | null) =>
    cents === null
      ? t('dashboard.notAvailable')
      : t('dashboard.perKm', { value: formatCurrency(cents) });
  const missingDistance = summary.distanceKm === 0 ? t('dashboard.notEnoughData') : undefined;

  return (
    <View style={styles.container}>
      <StatTile
        hero
        label={t('dashboard.totalCostPerKm')}
        value={perKm(summary.totalCostPerKmCents)}
        caption={missingDistance ?? t('dashboard.totalCostPerKmCaption')}
      />
      <View style={styles.row}>
        <StatTile
          style={styles.tile}
          label={t('dashboard.energyCostPerKm')}
          value={perKm(summary.energyCostPerKmCents)}
        />
        <StatTile
          style={styles.tile}
          label={t('dashboard.consumption')}
          value={
            summary.consumptionKwhPer100Km === null
              ? t('dashboard.notAvailable')
              : t('dashboard.kwhPer100Km', {
                  value: formatNumber(summary.consumptionKwhPer100Km, 1),
                })
          }
        />
      </View>
      <View style={styles.row}>
        <StatTile
          style={styles.tile}
          label={t('dashboard.distance')}
          value={t('dashboard.km', { value: formatNumber(summary.distanceKm) })}
        />
        <StatTile
          style={styles.tile}
          label={t('dashboard.totalCost')}
          value={formatCurrency(summary.totalCostCents)}
          caption={t('dashboard.totalCostCaption', {
            energy: formatCurrency(summary.energyCostCents),
            other: formatCurrency(summary.otherExpensesCents),
          })}
        />
      </View>

      <CombustionComparisonCard
        distanceKm={summary.distanceKm}
        electricCostCents={summary.energyCostCents}
        reference={reference.data}
        onConfigure={onOpenSettings}
      />
      <MonthlyCostChart months={months} />

      <AppText variant="caption" color="textMuted">
        {t('dashboard.methodNote')}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  tile: {
    flex: 1,
  },
});
