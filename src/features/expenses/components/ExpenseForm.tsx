import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { maskDateInput } from '@/shared/lib/forms/dateInput';
import { Button, spacing, type ChoiceOption } from '@/shared/ui';
import { FormChoiceChips } from '@/shared/ui/form/FormChoiceChips';
import { FormTextField } from '@/shared/ui/form/FormTextField';

import { expenseCategories, type ExpenseCategory } from '../domain/expense';
import {
  expenseDescriptionMaxLength,
  expenseFormSchema,
  type ExpenseFormInput,
  type ExpenseFormValues,
} from '../domain/expenseForm';

export type ExpenseFormProps = {
  defaultValues: ExpenseFormInput;
  submitting: boolean;
  onSubmit: (values: ExpenseFormValues) => void;
};

export function ExpenseForm({ defaultValues, submitting, onSubmit }: ExpenseFormProps) {
  const { t } = useTranslation();
  const { control, handleSubmit } = useForm<ExpenseFormInput, unknown, ExpenseFormValues>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues,
  });

  const categoryOptions: ChoiceOption<ExpenseCategory>[] = expenseCategories.map((value) => ({
    value,
    label: t(`expenses.categories.${value}`),
  }));

  return (
    <View style={styles.form}>
      <FormTextField
        control={control}
        name="date"
        label={t('expenses.fields.date')}
        placeholder={t('expenses.fields.datePlaceholder')}
        inputMode="numeric"
        format={maskDateInput}
      />
      <FormChoiceChips
        control={control}
        name="category"
        label={t('expenses.fields.category')}
        options={categoryOptions}
      />
      <FormTextField
        control={control}
        name="amount"
        label={t('expenses.fields.amount')}
        placeholder={t('expenses.fields.amountPlaceholder')}
        inputMode="decimal"
      />
      <FormTextField
        control={control}
        name="description"
        label={t('expenses.fields.description')}
        placeholder={t('expenses.fields.descriptionPlaceholder')}
        hint={t('expenses.fields.optional')}
        maxLength={expenseDescriptionMaxLength}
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
