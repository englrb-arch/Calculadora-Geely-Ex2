import { createServiceContext } from '@/shared/lib/di/createServiceContext';
import { createJsonCollection, type KeyValueStorage } from '@/shared/lib/storage';

import { expenseSchema, type Expense } from '../domain/expense';

export interface ExpenseRepository {
  list(): Promise<Expense[]>;
  /** Inserts the expense, or replaces the one with the same id. */
  save(expense: Expense): Promise<void>;
  remove(id: string): Promise<void>;
}

export function createExpenseRepository(storage: KeyValueStorage): ExpenseRepository {
  return createJsonCollection(storage, 'expenses:v1', expenseSchema);
}

export const [ExpenseRepositoryProvider, useExpenseRepository] =
  createServiceContext<ExpenseRepository>('ExpenseRepository');
