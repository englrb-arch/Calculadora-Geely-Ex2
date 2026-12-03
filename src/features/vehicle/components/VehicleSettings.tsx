import { useTranslation } from 'react-i18next';

import { createId } from '@/shared/lib/id';
import { AppText, Card, ErrorState, LoadingState } from '@/shared/ui';

import { toVehicle, toVehicleFormInput } from '../domain/vehicleForm';
import { useSaveVehicle, useVehicle } from '../hooks/useVehicle';
import { VehicleForm } from './VehicleForm';

export type VehicleSettingsProps = {
  /** The initial odometer can't exceed the lowest recharge reading already recorded. */
  maxInitialOdometerKm?: number;
};

/** Loads the vehicle and lets the user register or edit it. */
export function VehicleSettings({ maxInitialOdometerKm }: VehicleSettingsProps) {
  const { t } = useTranslation();
  const vehicle = useVehicle();
  const save = useSaveVehicle();

  if (vehicle.isPending) return <LoadingState />;
  if (vehicle.isError) return <ErrorState onRetry={() => void vehicle.refetch()} />;

  const current = vehicle.data;

  return (
    <Card>
      <AppText variant="subtitle" accessibilityRole="header">
        {t('vehicle.sectionTitle')}
      </AppText>
      {current === null && <AppText color="textMuted">{t('vehicle.intro')}</AppText>}
      <VehicleForm
        // Remount when the saved vehicle changes so the form shows what is stored.
        key={current?.id ?? 'new'}
        defaultValues={toVehicleFormInput(current)}
        submitting={save.isPending}
        maxInitialOdometerKm={maxInitialOdometerKm}
        onSubmit={(values) => save.mutate(toVehicle(values, current?.id ?? createId()))}
      />
      {save.isSuccess && (
        <AppText color="primary" accessibilityLiveRegion="polite">
          {t('vehicle.saved')}
        </AppText>
      )}
      {save.isError && (
        <AppText color="danger" accessibilityLiveRegion="polite">
          {t('vehicle.saveFailed')}
        </AppText>
      )}
    </Card>
  );
}
