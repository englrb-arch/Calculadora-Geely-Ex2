import type { FieldError } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { translateValidationMessage } from '@/shared/lib/i18n/validation';

/**
 * Error type for messages that are already translated (e.g. with values such as "15.200 km"),
 * set via `setError(name, { type: translatedErrorType, message })`.
 */
export const translatedErrorType = 'translated';

/** Display text for a field error: schema messages are i18n keys, translated ones pass through. */
export function useFieldErrorText() {
  const { t } = useTranslation();
  return (error: FieldError | undefined) =>
    error?.type === translatedErrorType
      ? error.message
      : translateValidationMessage(t, error?.message);
}
