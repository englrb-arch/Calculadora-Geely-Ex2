import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { useVehicle, VehicleRequiredState } from '@/features/vehicle';
import { todayIsoDate } from '@/shared/lib/forms/dateInput';
import { createId } from '@/shared/lib/id';
import {
  AppText,
  ConfirmDeleteButton,
  EmptyState,
  ErrorState,
  LoadingState,
  spacing,
} from '@/shared/ui';

import { toExpense, toExpenseFormInput, type ExpenseFormValues } from '../domain/expenseForm';
import { useDeleteExpense, useExpenses, useSaveExpense } from '../hooks/useExpenses';
import { ExpenseForm } from './ExpenseForm';

export type ExpenseEditorProps = {
  /** Omit to create a new expense. */
  expenseId?: string;
  /** Called after a successful save or delete. */
  onDone: () => void;
};

/** Creates, edits or deletes an expense. */
export function ExpenseEditor({ expenseId, onDone }: ExpenseEditorProps) {
  const { t } = useTranslation();
  const vehicle = useVehicle();
  const expenses = useExpenses();
  const save = useSaveExpense();
  const remove = useDeleteExpense();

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
  if (vehicle.data === null) return <VehicleRequiredState />;

  const vehicleId = vehicle.data.id;
  const existing = expenseId ? expenses.data.find((item) => item.id === expenseId) : undefined;
  if (expenseId !== undefined && existing === undefined) {
    return <EmptyState title={t('common.errorTitle')} message={t('expenses.notFound')} />;
  }

  const handleSubmit = (values: ExpenseFormValues) => {
    const expense = toExpense(values, { id: existing?.id ?? createId(), vehicleId });
    save.mutate(expense, { onSuccess: onDone });
  };

  return (
    <View style={styles.container}>
      <ExpenseForm
        defaultValues={toExpenseFormInput(existing ?? null, todayIsoDate())}
        submitting={save.isPending}
        onSubmit={handleSubmit}
      />
      {save.isError && (
        <AppText color="danger" accessibilityLiveRegion="polite">
          {t('expenses.saveFailed')}
        </AppText>
      )}
      {existing !== undefined && (
        <ConfirmDeleteButton
          label={t('expenses.delete')}
          confirmLabel={t('expenses.confirmDelete')}
          loading={remove.isPending}
          onConfirm={() => remove.mutate(existing.id, { onSuccess: onDone })}
        />
      )}
      {remove.isError && (
        <AppText color="danger" accessibilityLiveRegion="polite">
          {t('expenses.deleteFailed')}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
});
