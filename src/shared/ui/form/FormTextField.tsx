import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';

import { TextField, type TextFieldProps } from '../TextField';
import { useFieldErrorText } from './useFieldErrorText';

export type FormTextFieldProps<T extends FieldValues, TOutput = T> = Omit<
  TextFieldProps,
  'value' | 'onChangeText' | 'onBlur' | 'error'
> & {
  /** TOutput is what the form produces after validation (e.g. numbers parsed from text). */
  control: Control<T, unknown, TOutput>;
  name: FieldPath<T>;
  /** Reformats the text as the user types, e.g. a date mask. */
  format?: (text: string) => string;
};

/** TextField bound to a react-hook-form field whose value is text. */
export function FormTextField<T extends FieldValues, TOutput = T>({
  control,
  name,
  format,
  ...props
}: FormTextFieldProps<T, TOutput>) {
  const errorText = useFieldErrorText();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <TextField
          {...props}
          value={typeof field.value === 'string' ? field.value : ''}
          onChangeText={(text) => field.onChange(format ? format(text) : text)}
          onBlur={field.onBlur}
          error={errorText(fieldState.error)}
        />
      )}
    />
  );
}
