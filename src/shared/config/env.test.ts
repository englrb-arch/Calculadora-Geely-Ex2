import { parseEnv } from './env';

describe('parseEnv', () => {
  it('defaults the app environment to development', () => {
    expect(parseEnv({})).toEqual({ EXPO_PUBLIC_APP_ENV: 'development' });
  });

  it('accepts a known app environment', () => {
    expect(parseEnv({ EXPO_PUBLIC_APP_ENV: 'production' }).EXPO_PUBLIC_APP_ENV).toBe('production');
  });

  it('fails fast with a readable message for an unknown app environment', () => {
    expect(() => parseEnv({ EXPO_PUBLIC_APP_ENV: 'prod' })).toThrow(/EXPO_PUBLIC_APP_ENV/);
  });
});
