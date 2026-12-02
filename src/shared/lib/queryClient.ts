import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';

import type { Logger } from './logger';

/**
 * Data lives on the device, so: work offline ('always'), don't retry (a storage error won't fix
 * itself), and never refetch on our own — mutations invalidate what they change.
 */
export function createQueryClient(logger: Logger): QueryClient {
  return new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) =>
        logger.error(`Query ${JSON.stringify(query.queryKey)} failed`, error),
    }),
    mutationCache: new MutationCache({
      onError: (error) => logger.error('Mutation failed', error),
    }),
    defaultOptions: {
      queries: { networkMode: 'always', retry: false, staleTime: Infinity },
      mutations: { networkMode: 'always', retry: false },
    },
  });
}
