import { randomUUID } from 'expo-crypto';

/** Unique id for a new record. */
export function createId(): string {
  return randomUUID();
}
