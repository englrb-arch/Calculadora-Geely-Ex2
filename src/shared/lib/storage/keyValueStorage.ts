/** Minimal persistent string storage, so web and native implementations can be swapped. */
export interface KeyValueStorage {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
}
