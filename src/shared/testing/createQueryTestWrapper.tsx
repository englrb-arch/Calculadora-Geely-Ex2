import { QueryClientProvider, type QueryClient } from '@tanstack/react-query';
import type { ReactNode } from 'react';

import type { Logger } from '@/shared/lib/logger';
import { createQueryClient } from '@/shared/lib/queryClient';

/**
 * Production-configured client, minus cache garbage collection: its timers would otherwise keep
 * Jest running after the tests finish.
 */
export function createTestQueryClient(logger: Logger = { error: () => undefined }): QueryClient {
  const client = createQueryClient(logger);
  const defaults = client.getDefaultOptions();
  client.setDefaultOptions({
    queries: { ...defaults.queries, gcTime: Infinity },
    mutations: { ...defaults.mutations, gcTime: Infinity },
  });
  return client;
}

/** Wrapper for renderHook/render with a fresh query client per test. */
export function createQueryTestWrapper(
  wrap: (children: ReactNode) => ReactNode = (children) => children,
  client: QueryClient = createTestQueryClient(),
) {
  return function QueryTestWrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={client}>{wrap(children)}</QueryClientProvider>;
  };
}
