import { toCsv } from './csv';

describe('toCsv', () => {
  it('joins fields with semicolons and rows with CRLF', () => {
    expect(
      toCsv([
        ['Data', 'Valor (R$)'],
        ['02/12/2026', '27,45'],
      ]),
    ).toBe('Data;Valor (R$)\r\n02/12/2026;27,45');
  });

  it('quotes fields with separators, quotes or line breaks', () => {
    expect(toCsv([['a;b', 'diz "oi"', 'linha\nnova', 'simples']])).toBe(
      '"a;b";"diz ""oi""";"linha\nnova";simples',
    );
  });
});
