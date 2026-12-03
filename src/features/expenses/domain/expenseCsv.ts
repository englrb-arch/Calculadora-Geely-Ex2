import { formatDate } from '@/shared/lib/format';
import { formatMoneyInput } from '@/shared/lib/forms/numberInput';

import type { Expense, ExpenseCategory } from './expense';
import { sortByDateNewestFirst } from './expenseForm';

export type ExpenseCsvHeaders = {
  date: string;
  category: string;
  amount: string;
  description: string;
};

/** Spreadsheet rows, oldest first, with amounts written as Brazilian spreadsheets read them. */
export function expensesToCsvRows(
  expenses: readonly Expense[],
  labels: { headers: ExpenseCsvHeaders; categoryLabel: (category: ExpenseCategory) => string },
): string[][] {
  const { headers, categoryLabel } = labels;
  const rows = sortByDateNewestFirst(expenses)
    .reverse()
    .map((expense) => [
      formatDate(expense.date),
      categoryLabel(expense.category),
      formatMoneyInput(expense.amountCents),
      expense.description ?? '',
    ]);
  return [[headers.date, headers.category, headers.amount, headers.description], ...rows];
}
