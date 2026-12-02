import { act, renderHook, waitFor } from '@testing-library/react-native';

import { createMemoryKeyValueStorage } from '@/shared/lib/storage';
import { createQueryTestWrapper } from '@/shared/testing/createQueryTestWrapper';

import type { Vehicle } from '../domain/vehicle';
import { createVehicleRepository, VehicleRepositoryProvider } from '../services/vehicleRepository';
import { useSaveVehicle, useVehicle } from './useVehicle';

const vehicle: Vehicle = {
  id: 'v1',
  name: 'Geely EX2',
  batteryCapacityKwh: 39.4,
  initialOdometerKm: 1250,
};

function setup() {
  const repository = createVehicleRepository(createMemoryKeyValueStorage());
  const wrapper = createQueryTestWrapper((children) => (
    <VehicleRepositoryProvider value={repository}>{children}</VehicleRepositoryProvider>
  ));
  return renderHook(() => ({ vehicle: useVehicle(), save: useSaveVehicle() }), { wrapper });
}

describe('useVehicle', () => {
  it('has no vehicle before one is registered', async () => {
    const { result } = await setup();

    await waitFor(() => expect(result.current.vehicle.isSuccess).toBe(true));
    expect(result.current.vehicle.data).toBeNull();
  });

  it('shows the vehicle after saving it', async () => {
    const { result } = await setup();
    await waitFor(() => expect(result.current.vehicle.isSuccess).toBe(true));

    await act(() => result.current.save.mutateAsync(vehicle));

    await waitFor(() => expect(result.current.vehicle.data).toEqual(vehicle));
  });
});
