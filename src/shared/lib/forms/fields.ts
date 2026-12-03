import { z } from 'zod';

import { parseDateInput } from './dateInput';
import { parseDecimalInput, parseIntegerInput, parseMoneyInput } from './numberInput';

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

/** A DD/MM/AAAA text input, parsed into an ISO date (YYYY-MM-DD). */
export function dateField() {
  return requiredText.transform((text, ctx) => {
    const value = parseDateInput(text);
    if (value === null) {
      ctx.addIssue({ code: 'custom', message: 'validation.invalidDate' });
      return z.NEVER;
    }
    return value;
  });
}

/** An optional 0-100 percentage; empty text means "not informed". */
export function optionalPercentField() {
  return z
    .string()
    .trim()
    .transform((text, ctx) => {
      if (text === '') return undefined;
      const value = parseIntegerInput(text);
      if (value === null || value > 100) {
        ctx.addIssue({ code: 'custom', message: 'validation.invalidPercent' });
        return z.NEVER;
      }
      return value;
    });
}

/** A text input holding an amount in reais, parsed into positive whole cents. */
export function moneyField() {
  return requiredText
    .transform((text, ctx) => {
      const cents = parseMoneyInput(text);
      if (cents === null) {
        ctx.addIssue({ code: 'custom', message: 'validation.invalidNumber' });
        return z.NEVER;
      }
      return cents;
    })
    .pipe(z.number().positive({ error: 'validation.mustBePositive' }));
}
