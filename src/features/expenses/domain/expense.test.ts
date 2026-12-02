import { expenseSchema } from './expense';

const validExpense = {
  id: 'e1',
  vehicleId: 'v1',
  date: '2026-03-01',
  category: 'insurance',
  amountCents: 250000,
};

describe('expenseSchema', () => {
  it('accepts a valid expense with an optional description', () => {
    expect(expenseSchema.parse(validExpense)).toEqual(validExpense);
    expect(
      expenseSchema.parse({ ...validExpense, description: '  Seguro anual  ' }).description,
    ).toBe('Seguro anual');
  });

  it('rejects an unknown category', () => {
    expect(expenseSchema.safeParse({ ...validExpense, category: 'fuel' }).success).toBe(false);
  });

  it.each([0, -100, 10.5])('rejects an amount of %p cents', (amountCents) => {
    expect(expenseSchema.safeParse({ ...validExpense, amountCents }).success).toBe(false);
  });

  it('rejects an impossible calendar date', () => {
    expect(expenseSchema.safeParse({ ...validExpense, date: '2026-13-01' }).success).toBe(false);
  });
});
