import '@/shared/lib/i18n';

// Native storage isn't available under Jest; tests that need storage inject an in-memory one.
jest.mock('@react-native-async-storage/async-storage', () =>
  // jest.mock factories run before imports, so the mock must be required inline.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
