import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { AppText, Button, Card, ErrorState, LoadingState } from '@/shared/ui';
import { FormTextField } from '@/shared/ui/form/FormTextField';

import type { CombustionReference } from '../domain/combustion';
import {
  combustionReferenceFormSchema,
  toCombustionReferenceFormInput,
  type CombustionReferenceFormInput,
} from '../domain/combustionReferenceForm';
import {
  useCombustionReference,
  useSaveCombustionReference,
} from '../hooks/useCombustionReference';

/** Lets the user set the combustion car the dashboard compares against. */
export function CombustionReferenceSettings() {
  const { t } = useTranslation();
  const reference = useCombustionReference();
  const save = useSaveCombustionReference();

  if (reference.isPending) return <LoadingState />;
  if (reference.isError) return <ErrorState onRetry={() => void reference.refetch()} />;

  return (
    <Card>
      <AppText variant="subtitle" accessibilityRole="header">
        {t('combustionSettings.title')}
      </AppText>
      <AppText color="textMuted">{t('combustionSettings.intro')}</AppText>
      <CombustionReferenceForm
        defaultValues={toCombustionReferenceFormInput(reference.data)}
        submitting={save.isPending}
        onSubmit={(values) => save.mutate(values)}
      />
      {save.isSuccess && (
        <AppText color="primary" accessibilityLiveRegion="polite">
          {t('combustionSettings.saved')}
        </AppText>
      )}
      {save.isError && (
        <AppText color="danger" accessibilityLiveRegion="polite">
          {t('combustionSettings.saveFailed')}
        </AppText>
      )}
    </Card>
  );
}

function CombustionReferenceForm({
  defaultValues,
  submitting,
  onSubmit,
}: {
  defaultValues: CombustionReferenceFormInput;
  submitting: boolean;
  onSubmit: (values: CombustionReference) => void;
}) {
  const { t } = useTranslation();
  const { control, handleSubmit } = useForm<
    CombustionReferenceFormInput,
    unknown,
    CombustionReference
  >({
    resolver: zodResolver(combustionReferenceFormSchema),
    defaultValues,
  });

  return (
    <>
      <FormTextField
        control={control}
        name="fuelPricePerLiter"
        label={t('combustionSettings.fuelPrice')}
        placeholder={t('combustionSettings.fuelPricePlaceholder')}
        inputMode="decimal"
      />
      <FormTextField
        control={control}
        name="kmPerLiter"
        label={t('combustionSettings.kmPerLiter')}
        placeholder={t('combustionSettings.kmPerLiterPlaceholder')}
        inputMode="decimal"
      />
      <Button
        label={t('common.save')}
        loading={submitting}
        onPress={() => void handleSubmit(onSubmit)()}
      />
    </>
  );
}
