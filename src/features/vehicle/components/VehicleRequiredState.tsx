import { useTranslation } from 'react-i18next';

import { Button, EmptyState } from '@/shared/ui';

export type VehicleRequiredStateProps = {
  /** Omit to show the explanation without a button. */
  onSetupVehicle?: () => void;
};

/** Shown where records need a vehicle that hasn't been registered yet. */
export function VehicleRequiredState({ onSetupVehicle }: VehicleRequiredStateProps) {
  const { t } = useTranslation();
  return (
    <EmptyState
      title={t('vehicle.requiredTitle')}
      message={t('vehicle.requiredMessage')}
      action={
        onSetupVehicle && <Button label={t('vehicle.goToSettings')} onPress={onSetupVehicle} />
      }
    />
  );
}
