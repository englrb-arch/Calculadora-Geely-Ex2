import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { useVehicle } from '@/features/vehicle';
import { formatNumber } from '@/shared/lib/format';
import { todayIsoDate } from '@/shared/lib/forms/dateInput';
import { createId } from '@/shared/lib/id';
import { AppText, Button, EmptyState, ErrorState, LoadingState, spacing } from '@/shared/ui';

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
  const [confirmingDelete, setConfirmingDelete] = useState(false);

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
      />
    );
  }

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

      {existing !== undefined &&
        (confirmingDelete ? (
          <View style={styles.row}>
            <Button
              style={styles.rowItem}
              label={t('common.cancel')}
              variant="secondary"
              onPress={() => setConfirmingDelete(false)}
            />
            <Button
              style={styles.rowItem}
              label={t('recharges.confirmDelete')}
              variant="danger"
              loading={remove.isPending}
              onPress={() => remove.mutate(existing.id, { onSuccess: onDone })}
            />
          </View>
        ) : (
          <Button
            label={t('recharges.delete')}
            variant="danger"
            onPress={() => setConfirmingDelete(true)}
          />
        ))}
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
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  rowItem: {
    flex: 1,
  },
});
