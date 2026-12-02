import { createServiceContext } from '@/shared/lib/di/createServiceContext';
import { createJsonDocument, type KeyValueStorage } from '@/shared/lib/storage';

import { vehicleSchema, type Vehicle } from '../domain/vehicle';

/** The MVP tracks a single vehicle. */
export interface VehicleRepository {
  get(): Promise<Vehicle | null>;
  save(vehicle: Vehicle): Promise<void>;
}

export function createVehicleRepository(storage: KeyValueStorage): VehicleRepository {
  const document = createJsonDocument(storage, 'vehicle:v1', vehicleSchema);
  return {
    get: () => document.read(),
    save: (vehicle) => document.write(vehicle),
  };
}

export const [VehicleRepositoryProvider, useVehicleRepository] =
  createServiceContext<VehicleRepository>('VehicleRepository');
