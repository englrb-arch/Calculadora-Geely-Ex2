import {
  formatDecimalInput,
  formatMoneyInput,
  parseDecimalInput,
  parseIntegerInput,
  parseMoneyInput,
} from './numberInput';

describe('parseDecimalInput', () => {
  it.each([
    ['39,4', 39.4],
    ['39.4', 39.4],
    ['  12 ', 12],
    ['1.250,5', 1250.5],
    ['1.250', 1250],
    ['0,75', 0.75],
  ])('reads %p as %p', (text, expected) => {
    expect(parseDecimalInput(text)).toBe(expected);
  });

  it.each(['', 'abc', '1,2,3', '-5', '12a', ','])('rejects %p', (text) => {
    expect(parseDecimalInput(text)).toBeNull();
  });
});

describe('parseIntegerInput', () => {
  it.each([
    ['15200', 15200],
    ['15.200', 15200],
    ['1.234.567', 1234567],
    [' 0 ', 0],
  ])('reads %p as %p', (text, expected) => {
    expect(parseIntegerInput(text)).toBe(expected);
  });

  it.each(['', '15,5', '-1', 'mil'])('rejects %p', (text) => {
    expect(parseIntegerInput(text)).toBeNull();
  });
});

describe('formatDecimalInput', () => {
  it('writes decimals with a comma, as Brazilian users type them', () => {
    expect(formatDecimalInput(39.4)).toBe('39,4');
    expect(formatDecimalInput(50)).toBe('50');
  });
});

describe('parseMoneyInput', () => {
  it.each([
    ['27,45', 2745],
    ['R$ 27,45', 2745],
    ['r$1.250,00', 125000],
    ['0,1', 10],
    ['19.99', 1999],
  ])('reads %p as %p cents', (text, expected) => {
    expect(parseMoneyInput(text)).toBe(expected);
  });

  it.each(['', 'R$', 'caro'])('rejects %p', (text) => {
    expect(parseMoneyInput(text)).toBeNull();
  });
});

describe('formatMoneyInput', () => {
  it('always shows two decimals with a comma', () => {
    expect(formatMoneyInput(2745)).toBe('27,45');
    expect(formatMoneyInput(2700)).toBe('27,00');
  });
});
