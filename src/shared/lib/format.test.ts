import { formatCurrency, formatDate, formatMonth, formatNumber } from './format';

// Intl separates "R$" from the amount with a non-breaking space.
const normalizeSpaces = (text: string) => text.replace(/\s/g, ' ');

describe('formatCurrency', () => {
  it('formats cents as Brazilian reais', () => {
    expect(normalizeSpaces(formatCurrency(2745))).toBe('R$ 27,45');
    expect(normalizeSpaces(formatCurrency(123456))).toBe('R$ 1.234,56');
  });
});

describe('formatNumber', () => {
  it('uses Brazilian separators and the requested decimals', () => {
    expect(formatNumber(15200)).toBe('15.200');
    expect(formatNumber(30.5, 1)).toBe('30,5');
    expect(formatNumber(12, 1)).toBe('12,0');
  });
});

describe('formatDate', () => {
  it('formats an ISO date as DD/MM/AAAA', () => {
    expect(formatDate('2026-12-02')).toBe('02/12/2026');
  });
});

describe('formatMonth', () => {
  it('formats a YYYY-MM month with the pt-BR abbreviation', () => {
    expect(formatMonth('2026-11')).toBe('nov/2026');
    expect(formatMonth('2027-01')).toBe('jan/2027');
  });
});
