import { afterEach, beforeEach, describe, expectTypeOf, it, vi } from 'vitest';
import { type Config, type CurrencyType, type FetchMode, type FetchRequest, type FetchResponse, type LogProvider, type MarketType, type Options,  } from "../src/lib/Types.ts";

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('FileLockOptions test.', () => {

  it('LoggerProvider', () => {
    expectTypeOf<LogProvider>().toEqualTypeOf<Pick<Console, 'trace' | 'debug' | 'log' | 'info' | 'warn' | 'error'> & {fatal?: (...args: unknown[]) => void}>();
  });

});
