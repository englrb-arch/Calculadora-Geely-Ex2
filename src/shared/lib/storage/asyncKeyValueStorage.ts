import AsyncStorage from '@react-native-async-storage/async-storage';

import type { KeyValueStorage } from './keyValueStorage';

/** Device storage: AsyncStorage on iOS/Android, localStorage on the web. */
export const asyncKeyValueStorage: KeyValueStorage = {
  getItem: (key) => AsyncStorage.getItem(key),
  setItem: (key, value) => AsyncStorage.setItem(key, value),
};
