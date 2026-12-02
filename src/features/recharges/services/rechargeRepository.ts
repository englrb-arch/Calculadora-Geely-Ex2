import { createServiceContext } from '@/shared/lib/di/createServiceContext';
import { createJsonCollection, type KeyValueStorage } from '@/shared/lib/storage';

import { rechargeSchema, type Recharge } from '../domain/recharge';

export interface RechargeRepository {
  list(): Promise<Recharge[]>;
  /** Inserts the recharge, or replaces the one with the same id. */
  save(recharge: Recharge): Promise<void>;
  remove(id: string): Promise<void>;
}

export function createRechargeRepository(storage: KeyValueStorage): RechargeRepository {
  return createJsonCollection(storage, 'recharges:v1', rechargeSchema);
}

export const [RechargeRepositoryProvider, useRechargeRepository] =
  createServiceContext<RechargeRepository>('RechargeRepository');
