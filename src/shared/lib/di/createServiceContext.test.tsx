import { renderHook } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { createServiceContext } from './createServiceContext';

type Greeter = { greet(): string };
const [GreeterProvider, useGreeter] = createServiceContext<Greeter>('Greeter');

describe('createServiceContext', () => {
  it('returns the provided implementation', async () => {
    const greeter: Greeter = { greet: () => 'olá' };
    const wrapper = ({ children }: { children: ReactNode }) => (
      <GreeterProvider value={greeter}>{children}</GreeterProvider>
    );

    const { result } = await renderHook(() => useGreeter(), { wrapper });

    expect(result.current.greet()).toBe('olá');
  });

  it('fails with a clear message when the provider is missing', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);

    await expect(renderHook(() => useGreeter())).rejects.toThrow('Greeter was not provided');
  });
});
