import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { Button, spacing } from '@/shared/ui';
import { FormTextField } from '@/shared/ui/form/FormTextField';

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
};

export function VehicleForm({ defaultValues, submitting, onSubmit }: VehicleFormProps) {
  const { t } = useTranslation();
  const { control, handleSubmit } = useForm<VehicleFormInput, unknown, VehicleFormValues>({
    resolver: zodResolver(vehicleFormSchema),
    defaultValues,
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
      <Button
        label={t('common.save')}
        loading={submitting}
        onPress={() => void handleSubmit(onSubmit)()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.md,
  },
});
