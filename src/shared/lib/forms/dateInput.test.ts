import { maskDateInput, parseDateInput, todayIsoDate } from './dateInput';

describe('parseDateInput', () => {
  it('reads a DD/MM/AAAA date as an ISO date', () => {
    expect(parseDateInput('02/12/2026')).toBe('2026-12-02');
    expect(parseDateInput(' 29/02/2028 ')).toBe('2028-02-29');
  });

  it.each(['', '2/12/2026', '31/02/2026', '29/02/2026', '12/13/2026', '2026-12-02', 'ontem'])(
    'rejects %p',
    (text) => {
      expect(parseDateInput(text)).toBeNull();
    },
  );
});

describe('todayIsoDate', () => {
  it('uses the local calendar day', () => {
    expect(todayIsoDate(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05');
  });
});

describe('maskDateInput', () => {
  it.each([
    ['0', '0'],
    ['02', '02'],
    ['021', '02/1'],
    ['0212', '02/12'],
    ['02122026', '02/12/2026'],
    ['02/12/2026', '02/12/2026'],
    ['0212202699', '02/12/2026'],
    ['02-12', '02/12'],
  ])('formats %p as %p while typing', (typed, expected) => {
    expect(maskDateInput(typed)).toBe(expected);
  });
});
