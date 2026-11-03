import { afterEach, beforeEach, describe, expectTypeOf, it, vi } from 'vitest';
import { type CurrencyType, type FetchRequest, type FetchResponse, type LogProvider, type MarketType } from "../src/lib/Types.ts";

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('FileLockOptions test.', () => {

  it('CurrencyType', () => {
    expectTypeOf<CurrencyType>().toEqualTypeOf<'JPY' | 'USD'>();
  });

  it('FetchRequest', () => {
    expectTypeOf<FetchRequest>().toEqualTypeOf<{
      url: string;
      key: string;
      code: string | string[];
      headers?: Record<string, string>;
    }>();
  });

  it('FetchResponse', () => {
    expectTypeOf<FetchResponse>().toEqualTypeOf<{
      status: number;
      statusText: string;
      bodyText: string;
      code: string | string[];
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

});


