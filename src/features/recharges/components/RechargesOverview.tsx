import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet } from 'react-native';

import { useVehicle } from '@/features/vehicle';
import { Button, EmptyState, ErrorState, LoadingState, spacing } from '@/shared/ui';

import { sortNewestFirst } from '../domain/rechargeForm';
import { useRecharges } from '../hooks/useRecharges';
import { RechargeListItem } from './RechargeListItem';

export type RechargesOverviewProps = {
  onAdd: () => void;
  onSelect: (id: string) => void;
  onSetupVehicle: () => void;
};

/** The recharge history, or what to do first when there is none. */
export function RechargesOverview({ onAdd, onSelect, onSetupVehicle }: RechargesOverviewProps) {
  const { t } = useTranslation();
  const vehicle = useVehicle();
  const recharges = useRecharges();

  if (vehicle.isPending || recharges.isPending) return <LoadingState />;
  if (vehicle.isError || recharges.isError) {
    return (
      <ErrorState
        onRetry={() => {
          void vehicle.refetch();
          void recharges.refetch();
        }}
      />
    );
  }
  if (vehicle.data === null) {
    return (
      <EmptyState
        title={t('recharges.needsVehicleTitle')}
        message={t('recharges.needsVehicleMessage')}
        action={<Button label={t('recharges.goToSettings')} onPress={onSetupVehicle} />}
      />
    );
  }
  if (recharges.data.length === 0) {
    return (
      <EmptyState
        title={t('recharges.emptyTitle')}
        message={t('recharges.emptyMessage')}
        action={<Button label={t('recharges.addFirst')} onPress={onAdd} />}
      />
    );
  }

  return (
    <FlatList
      data={sortNewestFirst(recharges.data)}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <RechargeListItem recharge={item} onPress={onSelect} />}
      ListHeaderComponent={<Button label={t('recharges.add')} onPress={onAdd} />}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
    padding: spacing.md,
  },
});
