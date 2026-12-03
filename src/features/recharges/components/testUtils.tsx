import type { ReactNode } from 'react';

import {
  createVehicleRepository,
  VehicleRepositoryProvider,
  type Vehicle,
} from '@/features/vehicle';
import { createMemoryKeyValueStorage } from '@/shared/lib/storage';
import { createQueryTestWrapper } from '@/shared/testing/createQueryTestWrapper';

import type { Recharge } from '../domain/recharge';
import {
  createRechargeRepository,
  RechargeRepositoryProvider,
} from '../services/rechargeRepository';

export const testVehicle: Vehicle = {
  id: 'v1',
  name: 'Geely EX2',
  batteryCapacityKwh: 39.4,
  initialOdometerKm: 15000,
};

/** In-memory repositories pre-filled with the given data, plus a wrapper that provides them. */
export async function setupRecharges({
  vehicle = testVehicle,
  recharges = [],
}: { vehicle?: Vehicle | null; recharges?: Recharge[] } = {}) {
  const storage = createMemoryKeyValueStorage();
  const vehicleRepository = createVehicleRepository(storage);
  const rechargeRepository = createRechargeRepository(storage);
  if (vehicle) await vehicleRepository.save(vehicle);
  for (const recharge of recharges) await rechargeRepository.save(recharge);

  const wrapper = createQueryTestWrapper((children: ReactNode) => (
    <VehicleRepositoryProvider value={vehicleRepository}>
      <RechargeRepositoryProvider value={rechargeRepository}>{children}</RechargeRepositoryProvider>
    </VehicleRepositoryProvider>
  ));
  return { wrapper, rechargeRepository };
}
