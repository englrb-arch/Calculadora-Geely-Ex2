import { formatDecimalInput, parseDecimalInput, parseIntegerInput } from './numberInput';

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
