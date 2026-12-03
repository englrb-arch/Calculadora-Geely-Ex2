import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { translateValidationMessage } from '@/shared/lib/i18n/validation';

import { TextField, type TextFieldProps } from '../TextField';

export type FormTextFieldProps<T extends FieldValues, TOutput = T> = Omit<
  TextFieldProps,
  'value' | 'onChangeText' | 'onBlur' | 'error'
> & {
  /** TOutput is what the form produces after validation (e.g. numbers parsed from text). */
  control: Control<T, unknown, TOutput>;
  name: FieldPath<T>;
};

/** TextField bound to a react-hook-form field whose value is text. */
export function FormTextField<T extends FieldValues, TOutput = T>({
  control,
  name,
  ...props
}: FormTextFieldProps<T, TOutput>) {
  const { t } = useTranslation();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <TextField
          {...props}
          value={typeof field.value === 'string' ? field.value : ''}
          onChangeText={field.onChange}
          onBlur={field.onBlur}
          error={translateValidationMessage(t, fieldState.error?.message)}
        />
      )}
    />
  );
}
