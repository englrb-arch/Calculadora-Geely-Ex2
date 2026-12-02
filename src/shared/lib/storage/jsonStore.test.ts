import { z } from 'zod';

import { createJsonCollection, createJsonDocument, StoredDataError } from './jsonStore';
import { createMemoryKeyValueStorage } from './memoryKeyValueStorage';

const itemSchema = z.object({ id: z.string(), value: z.number() });

describe('createJsonDocument', () => {
  const schema = z.object({ name: z.string() });

  it('reads null when nothing was stored', async () => {
    const document = createJsonDocument(createMemoryKeyValueStorage(), 'doc', schema);
    expect(await document.read()).toBeNull();
  });

  it('reads back what was written', async () => {
    const document = createJsonDocument(createMemoryKeyValueStorage(), 'doc', schema);
    await document.write({ name: 'EX2' });
    expect(await document.read()).toEqual({ name: 'EX2' });
  });

  it('fails with StoredDataError when the stored text is not JSON', async () => {
    const storage = createMemoryKeyValueStorage({ doc: '{broken' });
    const document = createJsonDocument(storage, 'doc', schema);
    await expect(document.read()).rejects.toBeInstanceOf(StoredDataError);
  });

  it('fails with StoredDataError when the stored data does not match the schema', async () => {
    const storage = createMemoryKeyValueStorage({ doc: JSON.stringify({ name: 42 }) });
    const document = createJsonDocument(storage, 'doc', schema);
    await expect(document.read()).rejects.toBeInstanceOf(StoredDataError);
  });
});

describe('createJsonCollection', () => {
  const setup = () => createJsonCollection(createMemoryKeyValueStorage(), 'items', itemSchema);

  it('lists nothing when empty', async () => {
    expect(await setup().list()).toEqual([]);
  });

  it('inserts new items and replaces existing ones by id', async () => {
    const collection = setup();
    await collection.save({ id: 'a', value: 1 });
    await collection.save({ id: 'b', value: 2 });
    await collection.save({ id: 'a', value: 10 });

    expect(await collection.list()).toEqual([
      { id: 'a', value: 10 },
      { id: 'b', value: 2 },
    ]);
  });

  it('removes items by id', async () => {
    const collection = setup();
    await collection.save({ id: 'a', value: 1 });
    await collection.save({ id: 'b', value: 2 });
    await collection.remove('a');

    expect(await collection.list()).toEqual([{ id: 'b', value: 2 }]);
  });

  it('keeps every item when saves run at the same time', async () => {
    const collection = setup();
    await Promise.all([
      collection.save({ id: 'a', value: 1 }),
      collection.save({ id: 'b', value: 2 }),
      collection.save({ id: 'c', value: 3 }),
    ]);

    expect(await collection.list()).toHaveLength(3);
  });

  it('keeps working after a failed save', async () => {
    const collection = setup();
    // Invalid on purpose: the write is rejected by the schema.
    await expect(
      collection.save({ id: 'a', value: 'x' } as unknown as { id: string; value: number }),
    ).rejects.toThrow();
    await collection.save({ id: 'b', value: 2 });

    expect(await collection.list()).toEqual([{ id: 'b', value: 2 }]);
  });
});
