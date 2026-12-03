import { Controller, type Control, type FieldPathByValue, type FieldValues } from 'react-hook-form';

import { ChoiceChips, type ChoiceOption } from '../ChoiceChips';
import { useFieldErrorText } from './useFieldErrorText';

export type FormChoiceChipsProps<T extends FieldValues, TValue extends string, TOutput = T> = {
  control: Control<T, unknown, TOutput>;
  name: FieldPathByValue<T, TValue>;
  label: string;
  options: readonly ChoiceOption<TValue>[];
};

/** ChoiceChips bound to a react-hook-form field holding one of the options' values. */
export function FormChoiceChips<T extends FieldValues, TValue extends string, TOutput = T>({
  control,
  name,
  label,
  options,
}: FormChoiceChipsProps<T, TValue, TOutput>) {
  const errorText = useFieldErrorText();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <ChoiceChips
          label={label}
          options={options}
          value={field.value}
          onChange={field.onChange}
          error={errorText(fieldState.error)}
        />
      )}
    />
  );
}
