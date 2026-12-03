import type { TFunction } from 'i18next';

import { ptBR } from './locales/pt-BR';

type ValidationKey = `validation.${keyof typeof ptBR.validation}`;

function isValidationKey(message: string): message is ValidationKey {
  return (
    message.startsWith('validation.') && message.slice('validation.'.length) in ptBR.validation
  );
}

/** Turns a schema error message (an i18n key) into display text; unknown messages get a generic one. */
export function translateValidationMessage(t: TFunction, message: string | undefined) {
  if (message === undefined) return undefined;
  return t(isValidationKey(message) ? message : 'validation.generic');
}
