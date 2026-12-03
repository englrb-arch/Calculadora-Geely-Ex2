import type { ReactNode } from 'react';

import {
  createVehicleRepository,
  VehicleRepositoryProvider,
  type Vehicle,
} from '@/features/vehicle';
import { createMemoryKeyValueStorage } from '@/shared/lib/storage';
import { createQueryTestWrapper } from '@/shared/testing/createQueryTestWrapper';

import type { Expense } from '../domain/expense';
import { createExpenseRepository, ExpenseRepositoryProvider } from '../services/expenseRepository';

export const testVehicle: Vehicle = {
  id: 'v1',
  name: 'Geely EX2',
  batteryCapacityKwh: 39.4,
  initialOdometerKm: 15000,
};

/** In-memory repositories pre-filled with the given data, plus a wrapper that provides them. */
export async function setupExpenses({
  vehicle = testVehicle,
  expenses = [],
}: { vehicle?: Vehicle | null; expenses?: Expense[] } = {}) {
  const storage = createMemoryKeyValueStorage();
  const vehicleRepository = createVehicleRepository(storage);
  const expenseRepository = createExpenseRepository(storage);
  if (vehicle) await vehicleRepository.save(vehicle);
  for (const expense of expenses) await expenseRepository.save(expense);

  const wrapper = createQueryTestWrapper((children: ReactNode) => (
    <VehicleRepositoryProvider value={vehicleRepository}>
      <ExpenseRepositoryProvider value={expenseRepository}>{children}</ExpenseRepositoryProvider>
    </VehicleRepositoryProvider>
  ));
  return { wrapper, expenseRepository };
}
