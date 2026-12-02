import { resolveLanguage } from './language';

describe('resolveLanguage', () => {
  it('returns the first supported device language', () => {
    expect(resolveLanguage(['en-US', 'pt-BR'])).toBe('pt-BR');
  });

  it('falls back to pt-BR when no device language is supported', () => {
    expect(resolveLanguage(['en-US', 'es-ES'])).toBe('pt-BR');
  });

  it('falls back to pt-BR when the device reports no languages', () => {
    expect(resolveLanguage([])).toBe('pt-BR');
  });
});
