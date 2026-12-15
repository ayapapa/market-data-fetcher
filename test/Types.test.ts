import { afterEach, beforeEach, describe, expectTypeOf, it, vi } from 'vitest';
import { type Config, type CurrencyType, type FetchMode, type FetchRequest, type FetchResponse, type LogProvider, type MarketType, type Options,  } from "../src/lib/Types.ts";

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('FileLockOptions test.', () => {

  it('Config', () => {
    expectTypeOf<Config>().toEqualTypeOf<{
        cache?: boolean;
        cacheExpiration?: number;
        fetchMode?: FetchMode;
        fetchInterval?: number;
        lock?: boolean;
        lockTimeout?: number;
        lockTtl?: number;
        logger?: LogProvider;
        _debug?: boolean;
    }>();
  });

  it('CurrencyType', () => {
    expectTypeOf<CurrencyType>().toEqualTypeOf<'JPY' | 'USD'>();
  });

  it('FetchRequest', () => {
    expectTypeOf<FetchRequest>().toEqualTypeOf<{
      url: string;
      key: string;
      ticker: string;
      headers?: Record<string, string>;
    }>();
  });

  it('FetchResponse', () => {
    expectTypeOf<FetchResponse>().toEqualTypeOf<{
      status: number;
      statusText: string;
      bodyText: string;
      ticker: string;
      key: string;
      time: number;
      error?: boolean;
      errorMsg?: string;
    }>();
  });

  it('LoggerProvider', () => {
    expectTypeOf<LogProvider>().toEqualTypeOf<Pick<Console, 'trace' | 'debug' | 'log' | 'info' | 'warn' | 'error'> & {fatal?: (...args: unknown[]) => void}>();
  });

  it('MarketType', () => {
    expectTypeOf<MarketType>().toEqualTypeOf<'CRYPTO' | 'JPFUND' | 'JPSTOCK' | 'USSTOCK' | 'CURRENCY' | 'METAL' | 'UNKNOWN'>();
  });

  it('Options', () => {
    expectTypeOf<Options>().toEqualTypeOf<{
      refreshCache?: boolean;
      cacheExpiration?: number;
      lockTimeout?: number;
      lockTtl?: number;
    }>();
  });

});


