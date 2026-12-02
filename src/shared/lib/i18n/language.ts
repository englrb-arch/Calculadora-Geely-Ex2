export const supportedLanguages = ['pt-BR'] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];
export const fallbackLanguage: SupportedLanguage = 'pt-BR';

function isSupported(tag: string): tag is SupportedLanguage {
  return (supportedLanguages as readonly string[]).includes(tag);
}

/** Picks the first device language the app supports, in the user's order of preference. */
export function resolveLanguage(deviceLanguageTags: readonly string[]): SupportedLanguage {
  return deviceLanguageTags.find(isSupported) ?? fallbackLanguage;
}
