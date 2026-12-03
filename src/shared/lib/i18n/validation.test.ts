import { i18n } from './index';
import { translateValidationMessage } from './validation';

describe('translateValidationMessage', () => {
  const t = i18n.t.bind(i18n);

  it('translates known validation keys', () => {
    expect(translateValidationMessage(t, 'validation.required')).toBe('Campo obrigatório');
  });

  it('falls back to a generic message for anything else', () => {
    expect(translateValidationMessage(t, 'Too big: expected number to be <=300')).toBe(
      'Valor inválido',
    );
  });

  it('returns undefined when there is no error', () => {
    expect(translateValidationMessage(t, undefined)).toBeUndefined();
  });
});
