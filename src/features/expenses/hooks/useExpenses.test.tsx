import { act, renderHook, waitFor } from '@testing-library/react-native';

import { createMemoryKeyValueStorage } from '@/shared/lib/storage';
import { createQueryTestWrapper } from '@/shared/testing/createQueryTestWrapper';

import type { Expense } from '../domain/expense';
import { createExpenseRepository, ExpenseRepositoryProvider } from '../services/expenseRepository';
import { useDeleteExpense, useExpenses, useSaveExpense } from './useExpenses';

const expense: Expense = {
  id: 'e1',
  vehicleId: 'v1',
  date: '2026-03-01',
  category: 'insurance',
  amountCents: 250000,
};

async function setup() {
  const repository = createExpenseRepository(createMemoryKeyValueStorage());
  const wrapper = createQueryTestWrapper((children) => (
    <ExpenseRepositoryProvider value={repository}>{children}</ExpenseRepositoryProvider>
  ));
  const rendered = await renderHook(
    () => ({ list: useExpenses(), save: useSaveExpense(), remove: useDeleteExpense() }),
    { wrapper },
  );
  await waitFor(() => expect(rendered.result.current.list.isSuccess).toBe(true));
  return rendered;
}

describe('expense hooks', () => {
  it('refresh the list after saving and deleting an expense', async () => {
    const { result } = await setup();
    expect(result.current.list.data).toEqual([]);

    await act(() => result.current.save.mutateAsync(expense));
    await waitFor(() => expect(result.current.list.data).toEqual([expense]));

    await act(() => result.current.remove.mutateAsync('e1'));
    await waitFor(() => expect(result.current.list.data).toEqual([]));
  });
});
