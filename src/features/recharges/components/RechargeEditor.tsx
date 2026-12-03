import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { useVehicle, VehicleRequiredState } from '@/features/vehicle';
import { formatNumber } from '@/shared/lib/format';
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

import { validateOdometerReading } from '../domain/odometer';
import { toRecharge, toRechargeFormInput, type RechargeFormValues } from '../domain/rechargeForm';
import { useDeleteRecharge, useRecharges, useSaveRecharge } from '../hooks/useRecharges';
import { RechargeForm } from './RechargeForm';

export type RechargeEditorProps = {
  /** Omit to create a new recharge. */
  rechargeId?: string;
  /** Called after a successful save or delete. */
  onDone: () => void;
};

/** Creates, edits or deletes a recharge. */
export function RechargeEditor({ rechargeId, onDone }: RechargeEditorProps) {
  const { t } = useTranslation();
  const vehicle = useVehicle();
  const recharges = useRecharges();
  const save = useSaveRecharge();
  const remove = useDeleteRecharge();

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
  if (vehicle.data === null) return <VehicleRequiredState />;

  const currentVehicle = vehicle.data;
  const existing = rechargeId ? recharges.data.find((item) => item.id === rechargeId) : undefined;
  if (rechargeId !== undefined && existing === undefined) {
    return <EmptyState title={t('common.errorTitle')} message={t('recharges.notFound')} />;
  }

  const checkOdometer = (values: RechargeFormValues) => {
    const issue = validateOdometerReading(
      { id: existing?.id, date: values.date, odometerKm: values.odometerKm },
      recharges.data,
      currentVehicle.initialOdometerKm,
    );
    return issue && t(`recharges.odometer.${issue.code}`, { limit: formatNumber(issue.limitKm) });
  };

  const handleSubmit = (values: RechargeFormValues) => {
    const recharge = toRecharge(values, {
      id: existing?.id ?? createId(),
      vehicleId: currentVehicle.id,
    });
    save.mutate(recharge, { onSuccess: onDone });
  };

  return (
    <View style={styles.container}>
      <RechargeForm
        defaultValues={toRechargeFormInput(existing ?? null, todayIsoDate())}
        submitting={save.isPending}
        onSubmit={handleSubmit}
        checkOdometer={checkOdometer}
      />
      {save.isError && (
        <AppText color="danger" accessibilityLiveRegion="polite">
          {t('recharges.saveFailed')}
        </AppText>
      )}

      {existing !== undefined && (
        <ConfirmDeleteButton
          label={t('recharges.delete')}
          confirmLabel={t('recharges.confirmDelete')}
          loading={remove.isPending}
          onConfirm={() => remove.mutate(existing.id, { onSuccess: onDone })}
        />
      )}
      {remove.isError && (
        <AppText color="danger" accessibilityLiveRegion="polite">
          {t('recharges.deleteFailed')}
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
