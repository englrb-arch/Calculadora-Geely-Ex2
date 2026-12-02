import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { Expense } from '../domain/expense';
import { useExpenseRepository } from '../services/expenseRepository';

export const expenseKeys = {
  all: ['expenses'] as const,
};

export function useExpenses() {
  const repository = useExpenseRepository();
  return useQuery({ queryKey: expenseKeys.all, queryFn: () => repository.list() });
}

export function useSaveExpense() {
  const repository = useExpenseRepository();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (expense: Expense) => repository.save(expense),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: expenseKeys.all }),
  });
}

export function useDeleteExpense() {
  const repository = useExpenseRepository();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => repository.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: expenseKeys.all }),
  });
}
