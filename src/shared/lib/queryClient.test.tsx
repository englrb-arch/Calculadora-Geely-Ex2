import { useMutation, useQuery } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react-native';

import {
  createQueryTestWrapper,
  createTestQueryClient,
} from '@/shared/testing/createQueryTestWrapper';

import type { Logger } from './logger';

function setup() {
  const logger: Logger = { error: jest.fn() };
  const wrapper = createQueryTestWrapper(undefined, createTestQueryClient(logger));
  return { logger, wrapper };
}

describe('createQueryClient', () => {
  it('logs failed queries once, without retrying', async () => {
    const { logger, wrapper } = setup();
    const failure = new Error('disk unavailable');
    const queryFn = jest.fn().mockRejectedValue(failure);

    const { result } = await renderHook(() => useQuery({ queryKey: ['items'], queryFn }), {
      wrapper,
    });

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(queryFn).toHaveBeenCalledTimes(1);
    expect(logger.error).toHaveBeenCalledWith('Query ["items"] failed', failure);
  });

  it('logs failed mutations', async () => {
    const { logger, wrapper } = setup();
    const failure = new Error('disk full');

    const { result } = await renderHook(
      () => useMutation({ mutationFn: () => Promise.reject(failure) }),
      { wrapper },
    );
    await act(async () => {
      await result.current.mutateAsync().catch(() => undefined);
    });

    expect(logger.error).toHaveBeenCalledWith('Mutation failed', failure);
  });
});
