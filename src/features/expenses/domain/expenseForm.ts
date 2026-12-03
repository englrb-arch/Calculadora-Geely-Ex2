import { z } from 'zod';

import { formatDate } from '@/shared/lib/format';
import { dateField, moneyField } from '@/shared/lib/forms/fields';
import { formatMoneyInput } from '@/shared/lib/forms/numberInput';

import { expenseCategories, expenseSchema, type Expense } from './expense';

export const expenseDescriptionMaxLength = 120;

export const expenseFormSchema = z
  .object({
    date: dateField(),
    category: z.enum(expenseCategories),
    amount: moneyField(),
    description: z
      .string()
      .trim()
      .max(expenseDescriptionMaxLength, { error: 'validation.tooLong' }),
  })
  .transform(({ amount, description, ...values }) => ({
    ...values,
    amountCents: amount,
    description: description === '' ? undefined : description,
  }));

/** What the inputs hold (text and choices). */
export type ExpenseFormInput = z.input<typeof expenseFormSchema>;
/** What a valid form produces. */
export type ExpenseFormValues = z.output<typeof expenseFormSchema>;

export function toExpenseFormInput(expense: Expense | null, today: string): ExpenseFormInput {
  return {
    date: formatDate(expense?.date ?? today),
    category: expense?.category ?? 'maintenance',
    amount: expense ? formatMoneyInput(expense.amountCents) : '',
    description: expense?.description ?? '',
  };
}

export function toExpense(
  values: ExpenseFormValues,
  ids: { id: string; vehicleId: string },
): Expense {
  return expenseSchema.parse({ ...ids, ...values });
}

export function sortByDateNewestFirst<T extends { date: string }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}
