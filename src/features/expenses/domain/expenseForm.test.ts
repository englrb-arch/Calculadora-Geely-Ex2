import type { Expense } from './expense';
import {
  expenseFormSchema,
  sortByDateNewestFirst,
  toExpense,
  toExpenseFormInput,
  type ExpenseFormInput,
} from './expenseForm';

const filled: ExpenseFormInput = {
  date: '01/03/2026',
  category: 'insurance',
  amount: '2.500,00',
  description: '',
};

describe('expenseFormSchema', () => {
  it('parses the amount into cents and drops an empty description', () => {
    expect(expenseFormSchema.parse(filled)).toEqual({
      date: '2026-03-01',
      category: 'insurance',
      amountCents: 250000,
      description: undefined,
    });
  });

  it('keeps a trimmed description', () => {
    const values = expenseFormSchema.parse({ ...filled, description: '  Seguro anual ' });
    expect(values.description).toBe('Seguro anual');
  });

  it('reports each problem with an i18n key', () => {
    const result = expenseFormSchema.safeParse({ ...filled, date: '', amount: '0' });
    const messages = Object.fromEntries(
      (result.error?.issues ?? []).map((issue) => [issue.path[0], issue.message]),
    );
    expect(messages).toEqual({
      date: 'validation.required',
      amount: 'validation.mustBePositive',
    });
  });
});

const expense: Expense = {
  id: 'e1',
  vehicleId: 'v1',
  date: '2026-03-01',
  category: 'maintenance',
  amountCents: 35000,
  description: 'Revisão',
};

describe('toExpenseFormInput', () => {
  it('starts a new expense today as maintenance', () => {
    expect(toExpenseFormInput(null, '2026-12-03')).toEqual({
      date: '03/12/2026',
      category: 'maintenance',
      amount: '',
      description: '',
    });
  });

  it('round-trips an existing expense through the form', () => {
    const values = expenseFormSchema.parse(toExpenseFormInput(expense, '2026-12-03'));
    expect(toExpense(values, { id: 'e1', vehicleId: 'v1' })).toEqual(expense);
  });
});

describe('sortByDateNewestFirst', () => {
  it('orders by date, newest first', () => {
    const sorted = sortByDateNewestFirst([
      { id: 'a', date: '2026-01-10' },
      { id: 'b', date: '2026-02-01' },
    ]);
    expect(sorted.map((item) => item.id)).toEqual(['b', 'a']);
  });
});
