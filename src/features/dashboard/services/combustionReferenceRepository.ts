import { createServiceContext } from '@/shared/lib/di/createServiceContext';
import { createJsonDocument, type KeyValueStorage } from '@/shared/lib/storage';

import { combustionReferenceSchema, type CombustionReference } from '../domain/combustion';

/** The combustion car the user compares against (fuel price and efficiency). */
export interface CombustionReferenceRepository {
  get(): Promise<CombustionReference | null>;
  save(reference: CombustionReference): Promise<void>;
}

export function createCombustionReferenceRepository(
  storage: KeyValueStorage,
): CombustionReferenceRepository {
  const document = createJsonDocument(storage, 'combustionReference:v1', combustionReferenceSchema);
  return {
    get: () => document.read(),
    save: (reference) => document.write(reference),
  };
}

export const [CombustionReferenceRepositoryProvider, useCombustionReferenceRepository] =
  createServiceContext<CombustionReferenceRepository>('CombustionReferenceRepository');
