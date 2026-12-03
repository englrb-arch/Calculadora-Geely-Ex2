import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { Recharge } from '../domain/recharge';
import { useRechargeRepository } from '../services/rechargeRepository';

export const rechargeKeys = {
  all: ['recharges'] as const,
};

export function useRecharges() {
  const repository = useRechargeRepository();
  return useQuery({ queryKey: rechargeKeys.all, queryFn: () => repository.list() });
}

/** Lowest odometer among recorded recharges, which the vehicle's initial odometer can't exceed. */
export function useLowestRechargeOdometer(): number | undefined {
  const { data } = useRecharges();
  return data && data.length > 0 ? Math.min(...data.map((item) => item.odometerKm)) : undefined;
}

export function useSaveRecharge() {
  const repository = useRechargeRepository();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (recharge: Recharge) => repository.save(recharge),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: rechargeKeys.all }),
  });
}

export function useDeleteRecharge() {
  const repository = useRechargeRepository();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => repository.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: rechargeKeys.all }),
  });
}
