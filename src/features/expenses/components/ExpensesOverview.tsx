import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet } from 'react-native';

import { useVehicle, VehicleRequiredState } from '@/features/vehicle';
import { Button, EmptyState, ErrorState, LoadingState, spacing } from '@/shared/ui';

import { sortByDateNewestFirst } from '../domain/expenseForm';
import { useExpenses } from '../hooks/useExpenses';
import { ExpenseListItem } from './ExpenseListItem';

export type ExpensesOverviewProps = {
  onAdd: () => void;
  onSelect: (id: string) => void;
  onSetupVehicle: () => void;
};

/** The expense history, or what to do first when there is none. */
export function ExpensesOverview({ onAdd, onSelect, onSetupVehicle }: ExpensesOverviewProps) {
  const { t } = useTranslation();
  const vehicle = useVehicle();
  const expenses = useExpenses();

  if (vehicle.isPending || expenses.isPending) return <LoadingState />;
  if (vehicle.isError || expenses.isError) {
    return (
      <ErrorState
        onRetry={() => {
          void vehicle.refetch();
          void expenses.refetch();
        }}
      />
    );
  }
  if (vehicle.data === null) return <VehicleRequiredState onSetupVehicle={onSetupVehicle} />;
  if (expenses.data.length === 0) {
    return (
      <EmptyState
        title={t('expenses.emptyTitle')}
        message={t('expenses.emptyMessage')}
        action={<Button label={t('expenses.addFirst')} onPress={onAdd} />}
      />
    );
  }

  return (
    <FlatList
      data={sortByDateNewestFirst(expenses.data)}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ExpenseListItem expense={item} onPress={onSelect} />}
      ListHeaderComponent={<Button label={t('expenses.add')} onPress={onAdd} />}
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
