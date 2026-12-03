import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { maskDateInput } from '@/shared/lib/forms/dateInput';
import { Button, spacing, type ChoiceOption } from '@/shared/ui';
import { FormChoiceChips } from '@/shared/ui/form/FormChoiceChips';
import { FormTextField } from '@/shared/ui/form/FormTextField';
import { translatedErrorType } from '@/shared/ui/form/useFieldErrorText';

import { chargeLocations, type ChargeLocation } from '../domain/recharge';
import {
  costModes,
  rechargeFormSchema,
  type CostMode,
  type RechargeFormInput,
  type RechargeFormValues,
} from '../domain/rechargeForm';

export type RechargeFormProps = {
  defaultValues: RechargeFormInput;
  submitting: boolean;
  onSubmit: (values: RechargeFormValues) => void;
  /** Checks the odometer against other readings; returns a translated message when it doesn't fit. */
  checkOdometer: (values: RechargeFormValues) => string | null;
};

export function RechargeForm({
  defaultValues,
  submitting,
  onSubmit,
  checkOdometer,
}: RechargeFormProps) {
  const { t } = useTranslation();
  const { control, handleSubmit, setError } = useForm<
    RechargeFormInput,
    unknown,
    RechargeFormValues
  >({
    resolver: zodResolver(rechargeFormSchema),
    defaultValues,
  });
  const location = useWatch({ control, name: 'location' });
  const costMode = useWatch({ control, name: 'costMode' });

  const locationOptions: ChoiceOption<ChargeLocation>[] = chargeLocations.map((value) => ({
    value,
    label: t(`recharges.locations.${value}`),
  }));
  const costModeOptions: ChoiceOption<CostMode>[] = costModes.map((value) => ({
    value,
    label: t(`recharges.costModes.${value}`),
  }));

  const submit = handleSubmit((values) => {
    const odometerProblem = checkOdometer(values);
    if (odometerProblem !== null) {
      setError(
        'odometerKm',
        { type: translatedErrorType, message: odometerProblem },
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
        name="date"
        label={t('recharges.fields.date')}
        placeholder={t('recharges.fields.datePlaceholder')}
        inputMode="numeric"
        format={maskDateInput}
      />
      <FormChoiceChips
        control={control}
        name="location"
        label={t('recharges.fields.location')}
        options={locationOptions}
      />
      <FormTextField
        control={control}
        name="energyKwh"
        label={t('recharges.fields.energy')}
        placeholder={t('recharges.fields.energyPlaceholder')}
        hint={t('recharges.fields.energyHint')}
        inputMode="decimal"
      />
      {location !== 'free' && (
        <>
          <FormChoiceChips
            control={control}
            name="costMode"
            label={t('recharges.fields.costMode')}
            options={costModeOptions}
          />
          {costMode === 'total' ? (
            <FormTextField
              key="total"
              control={control}
              name="cost"
              label={t('recharges.fields.costTotal')}
              placeholder={t('recharges.fields.costTotalPlaceholder')}
              inputMode="decimal"
            />
          ) : (
            <FormTextField
              key="perKwh"
              control={control}
              name="cost"
              label={t('recharges.fields.costPerKwh')}
              placeholder={t('recharges.fields.costPerKwhPlaceholder')}
              inputMode="decimal"
            />
          )}
        </>
      )}
      <FormTextField
        control={control}
        name="odometerKm"
        label={t('recharges.fields.odometer')}
        placeholder={t('recharges.fields.odometerPlaceholder')}
        inputMode="numeric"
      />
      <View style={styles.row}>
        <View style={styles.rowItem}>
          <FormTextField
            control={control}
            name="startPercent"
            label={t('recharges.fields.startPercent')}
            hint={t('recharges.fields.optional')}
            inputMode="numeric"
          />
        </View>
        <View style={styles.rowItem}>
          <FormTextField
            control={control}
            name="endPercent"
            label={t('recharges.fields.endPercent')}
            hint={t('recharges.fields.optional')}
            inputMode="numeric"
          />
        </View>
      </View>
      <Button label={t('common.save')} loading={submitting} onPress={() => void submit()} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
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
