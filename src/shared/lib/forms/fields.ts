import { z } from 'zod';

import { parseDecimalInput, parseIntegerInput } from './numberInput';

// Messages are i18n keys under `validation`; form fields translate them when displaying.
export const requiredText = z.string().trim().min(1, { error: 'validation.required' });

/** A text input holding a positive decimal (e.g. kWh), parsed into a number. */
export function decimalField({ max }: { max: number }) {
  return requiredText
    .transform((text, ctx) => {
      const value = parseDecimalInput(text);
      if (value === null) {
        ctx.addIssue({ code: 'custom', message: 'validation.invalidNumber' });
        return z.NEVER;
      }
      return value;
    })
    .pipe(
      z
        .number()
        .positive({ error: 'validation.mustBePositive' })
        .max(max, { error: 'validation.tooLarge' }),
    );
}

/** A text input holding a non-negative whole number (e.g. km), parsed into a number. */
export function integerField() {
  return requiredText.transform((text, ctx) => {
    const value = parseIntegerInput(text);
    if (value === null) {
      ctx.addIssue({ code: 'custom', message: 'validation.invalidWholeNumber' });
      return z.NEVER;
    }
    return value;
  });
}
