import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { CombustionReference } from '../domain/combustion';
import { useCombustionReferenceRepository } from '../services/combustionReferenceRepository';

export const combustionReferenceKeys = {
  current: ['combustionReference'] as const,
};

export function useCombustionReference() {
  const repository = useCombustionReferenceRepository();
  return useQuery({ queryKey: combustionReferenceKeys.current, queryFn: () => repository.get() });
}

export function useSaveCombustionReference() {
  const repository = useCombustionReferenceRepository();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (reference: CombustionReference) => repository.save(reference),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: combustionReferenceKeys.current }),
  });
}
