import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { Vehicle } from '../domain/vehicle';
import { useVehicleRepository } from '../services/vehicleRepository';

export const vehicleKeys = {
  current: ['vehicle'] as const,
};

export function useVehicle() {
  const repository = useVehicleRepository();
  return useQuery({ queryKey: vehicleKeys.current, queryFn: () => repository.get() });
}

export function useSaveVehicle() {
  const repository = useVehicleRepository();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (vehicle: Vehicle) => repository.save(vehicle),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehicleKeys.current }),
  });
}
