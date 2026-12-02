import { act, renderHook, waitFor } from '@testing-library/react-native';

import { createMemoryKeyValueStorage } from '@/shared/lib/storage';
import { createQueryTestWrapper } from '@/shared/testing/createQueryTestWrapper';

import type { Recharge } from '../domain/recharge';
import {
  createRechargeRepository,
  RechargeRepositoryProvider,
} from '../services/rechargeRepository';
import { useDeleteRecharge, useRecharges, useSaveRecharge } from './useRecharges';

const recharge: Recharge = {
  id: 'r1',
  vehicleId: 'v1',
  date: '2026-12-02',
  location: 'home',
  energyKwh: 30.5,
  costCents: 2745,
  odometerKm: 15200,
};

async function setup() {
  const repository = createRechargeRepository(createMemoryKeyValueStorage());
  const wrapper = createQueryTestWrapper((children) => (
    <RechargeRepositoryProvider value={repository}>{children}</RechargeRepositoryProvider>
  ));
  const rendered = await renderHook(
    () => ({ list: useRecharges(), save: useSaveRecharge(), remove: useDeleteRecharge() }),
    { wrapper },
  );
  await waitFor(() => expect(rendered.result.current.list.isSuccess).toBe(true));
  return rendered;
}

describe('recharge hooks', () => {
  it('start with an empty list', async () => {
    const { result } = await setup();
    expect(result.current.list.data).toEqual([]);
  });

  it('refresh the list after saving and editing a recharge', async () => {
    const { result } = await setup();

    await act(() => result.current.save.mutateAsync(recharge));
    await waitFor(() => expect(result.current.list.data).toEqual([recharge]));

    await act(() => result.current.save.mutateAsync({ ...recharge, costCents: 3000 }));
    await waitFor(() => expect(result.current.list.data?.[0]?.costCents).toBe(3000));
  });

  it('refresh the list after deleting a recharge', async () => {
    const { result } = await setup();
    await act(() => result.current.save.mutateAsync(recharge));
    await waitFor(() => expect(result.current.list.data).toHaveLength(1));

    await act(() => result.current.remove.mutateAsync('r1'));

    await waitFor(() => expect(result.current.list.data).toEqual([]));
  });
});
