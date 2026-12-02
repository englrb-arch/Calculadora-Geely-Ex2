import { getLocales } from 'expo-localization';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import { fallbackLanguage, resolveLanguage } from './language';
import { ptBR } from './locales/pt-BR';

export const defaultNS = 'translation';
export const resources = {
  'pt-BR': { translation: ptBR },
} as const;

export const i18n = createInstance();

void i18n.use(initReactI18next).init({
  resources,
  lng: resolveLanguage(getLocales().map((locale) => locale.languageTag)),
  fallbackLng: fallbackLanguage,
  defaultNS,
  // Resources are bundled, so initialise synchronously and avoid a first render without texts.
  initAsync: false,
  interpolation: { escapeValue: false },
});
