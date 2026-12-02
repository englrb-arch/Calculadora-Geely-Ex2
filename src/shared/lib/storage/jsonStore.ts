import { z } from 'zod';

import type { KeyValueStorage } from './keyValueStorage';

/** Raised when stored data can't be read back, instead of silently discarding the user's records. */
export class StoredDataError extends Error {
  constructor(
    readonly key: string,
    options: { cause: unknown },
  ) {
    super(`Stored data under "${key}" is invalid`, options);
    this.name = 'StoredDataError';
  }
}

export type JsonDocument<T> = {
  read(): Promise<T | null>;
  write(value: T): Promise<void>;
};

/** A single JSON value stored under one key, validated on every read and write. */
export function createJsonDocument<T>(
  storage: KeyValueStorage,
  key: string,
  schema: z.ZodType<T>,
): JsonDocument<T> {
  return {
    async read() {
      const raw = await storage.getItem(key);
      if (raw === null) return null;

      let data: unknown;
      try {
        data = JSON.parse(raw);
      } catch (error) {
        throw new StoredDataError(key, { cause: error });
      }

      const result = schema.safeParse(data);
      if (!result.success) throw new StoredDataError(key, { cause: result.error });
      return result.data;
    },
    async write(value) {
      await storage.setItem(key, JSON.stringify(schema.parse(value)));
    },
  };
}

export type JsonCollection<T extends { id: string }> = {
  list(): Promise<T[]>;
  /** Inserts the item, or replaces the one with the same id. */
  save(item: T): Promise<void>;
  remove(id: string): Promise<void>;
};

/** A list of records stored as one JSON array under one key. */
export function createJsonCollection<T extends { id: string }>(
  storage: KeyValueStorage,
  key: string,
  itemSchema: z.ZodType<T>,
): JsonCollection<T> {
  const document = createJsonDocument(storage, key, z.array(itemSchema));
  const list = async () => (await document.read()) ?? [];

  // Saves are read-modify-write; running them one at a time keeps a fast double tap from losing data.
  let queue: Promise<unknown> = Promise.resolve();
  const exclusive = <R>(task: () => Promise<R>): Promise<R> => {
    const run = queue.then(task, task);
    queue = run.catch(() => undefined);
    return run;
  };

  return {
    list,
    save: (item) =>
      exclusive(async () => {
        const items = await list();
        const exists = items.some((existing) => existing.id === item.id);
        await document.write(
          exists
            ? items.map((existing) => (existing.id === item.id ? item : existing))
            : [...items, item],
        );
      }),
    remove: (id) =>
      exclusive(async () => {
        const items = await list();
        await document.write(items.filter((existing) => existing.id !== id));
      }),
  };
}
