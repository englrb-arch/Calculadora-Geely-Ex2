import { createContext, use, type ReactNode } from 'react';

/**
 * Creates a provider/hook pair for injecting a dependency (e.g. a repository), so consumers depend
 * on an interface and tests or other platforms can supply a different implementation.
 */
export function createServiceContext<T>(name: string) {
  const Context = createContext<T | null>(null);

  function ServiceProvider({ value, children }: { value: T; children: ReactNode }) {
    return <Context value={value}>{children}</Context>;
  }

  function useService(): T {
    const service = use(Context);
    if (service === null) {
      throw new Error(`${name} was not provided. Wrap the component tree in its provider.`);
    }
    return service;
  }

  return [ServiceProvider, useService] as const;
}
