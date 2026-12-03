import { QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';

import {
  CombustionReferenceRepositoryProvider,
  createCombustionReferenceRepository,
} from '@/features/dashboard';
import { createExpenseRepository, ExpenseRepositoryProvider } from '@/features/expenses';
import { createRechargeRepository, RechargeRepositoryProvider } from '@/features/recharges';
import { createVehicleRepository, VehicleRepositoryProvider } from '@/features/vehicle';
import { consoleLogger } from '@/shared/lib/logger';
import { createQueryClient } from '@/shared/lib/queryClient';
import { asyncKeyValueStorage } from '@/shared/lib/storage';

/**
 * Composition root: the only place that picks concrete implementations (device storage, console
 * logging). Everything below depends on the interfaces injected here.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => createQueryClient(consoleLogger));
  const [repositories] = useState(() => ({
    vehicle: createVehicleRepository(asyncKeyValueStorage),
    recharges: createRechargeRepository(asyncKeyValueStorage),
    expenses: createExpenseRepository(asyncKeyValueStorage),
    combustionReference: createCombustionReferenceRepository(asyncKeyValueStorage),
  }));

  return (
    <QueryClientProvider client={queryClient}>
      <VehicleRepositoryProvider value={repositories.vehicle}>
        <RechargeRepositoryProvider value={repositories.recharges}>
          <ExpenseRepositoryProvider value={repositories.expenses}>
            <CombustionReferenceRepositoryProvider value={repositories.combustionReference}>
              {children}
            </CombustionReferenceRepositoryProvider>
          </ExpenseRepositoryProvider>
        </RechargeRepositoryProvider>
      </VehicleRepositoryProvider>
    </QueryClientProvider>
  );
}
