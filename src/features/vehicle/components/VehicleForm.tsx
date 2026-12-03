import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { formatNumber } from '@/shared/lib/format';
import { Button, spacing } from '@/shared/ui';
import { FormTextField } from '@/shared/ui/form/FormTextField';
import { translatedErrorType } from '@/shared/ui/form/useFieldErrorText';

import {
  vehicleFormSchema,
  vehicleNameMaxLength,
  type VehicleFormInput,
  type VehicleFormValues,
} from '../domain/vehicleForm';

export type VehicleFormProps = {
  defaultValues: VehicleFormInput;
  submitting: boolean;
  onSubmit: (values: VehicleFormValues) => void;
  maxInitialOdometerKm?: number;
};

export function VehicleForm({
  defaultValues,
  submitting,
  onSubmit,
  maxInitialOdometerKm,
}: VehicleFormProps) {
  const { t } = useTranslation();
  const { control, handleSubmit, setError } = useForm<VehicleFormInput, unknown, VehicleFormValues>(
    {
      resolver: zodResolver(vehicleFormSchema),
      defaultValues,
    },
  );

  const submit = handleSubmit((values) => {
    if (maxInitialOdometerKm !== undefined && values.initialOdometerKm > maxInitialOdometerKm) {
      setError(
        'initialOdometerKm',
        {
          type: translatedErrorType,
          message: t('vehicle.initialOdometerAboveRecharges', {
            limit: formatNumber(maxInitialOdometerKm),
          }),
        },
        { shouldFocus: true },
      );
      return;
    }
    onSubmit(values);
  });

  return (
    <View style={styles.form}>
      <FormTextField
        control={control}
        name="name"
        label={t('vehicle.name')}
        placeholder={t('vehicle.namePlaceholder')}
        maxLength={vehicleNameMaxLength}
        autoCapitalize="words"
      />
      <FormTextField
        control={control}
        name="batteryCapacityKwh"
        label={t('vehicle.batteryCapacity')}
        placeholder={t('vehicle.batteryCapacityPlaceholder')}
        inputMode="decimal"
      />
      <FormTextField
        control={control}
        name="initialOdometerKm"
        label={t('vehicle.initialOdometer')}
        placeholder={t('vehicle.initialOdometerPlaceholder')}
        hint={t('vehicle.initialOdometerHint')}
        inputMode="numeric"
      />
      <Button label={t('common.save')} loading={submitting} onPress={() => void submit()} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.md,
  },
});
