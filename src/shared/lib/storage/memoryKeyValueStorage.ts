import type { KeyValueStorage } from './keyValueStorage';

/** In-memory storage for tests and previews. */
export function createMemoryKeyValueStorage(initial: Record<string, string> = {}): KeyValueStorage {
  const data = new Map(Object.entries(initial));
  return {
    getItem: async (key) => data.get(key) ?? null,
    setItem: async (key, value) => {
      data.set(key, value);
    },
  };
}
