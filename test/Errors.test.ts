import { afterEach, beforeEach, describe, expect, /*expectTypeOf,*/ it, vi } from 'vitest';
import { MarketDataError, MarketDataFetchError  } from '../src/index.ts';
//import { type Config, type CurrencyType, type FetchMode, type FetchRequest, type FetchResponse, type LogProvider, type MarketType, type Options,  } from "../src/lib/Types.ts";

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('FileLockOptions test.', () => {

  it('MarketDataError.fromObject', () => {
    const time = Date.now();
    const err = MarketDataError.fromObject({
      errorMsg: "hoge",
      code: "ehehe",
      time
    });
    expect(err).toMatchObject({
      message: "hoge",
      errorMsg: "hoge",
      code: "ehehe",
      time
    });
  });

   
  it('MarketDataFetchError', () => {
    const err = new MarketDataFetchError("hoge", "ehehe");
    expect(err).toMatchObject({
      message: "hoge",
      code: "ehehe",
    });
    expect(err.time).toBeLessThanOrEqual(Date.now());
  });

});
