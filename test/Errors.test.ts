import { afterEach, beforeEach, describe, expect, /*expectTypeOf,*/ it, vi } from 'vitest';
import { MarketDataError, MarketDataFetchError  } from '../src/index.ts';

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Error test.', () => {

  it('MarketDataError.fromObject', () => {
    const time = Date.now();
    const obj = {
      errorMsg: "hoge",
      code: "code",
      ticker: "ehehe",
      time
    };
    const err = MarketDataError.fromObject(obj);
    expect(err).toMatchObject(obj);
    /*
    {
      message: "hoge",
      errorMsg: "hoge",
      code: "code",
      ticker: "ehehe",
      time
    });
    */
  });

   
  it('MarketDataFetchError', () => {
    const err = new MarketDataFetchError("hoge", { status: 404, statusText: "not found", ticker: "ehehe" });
    expect(err).toMatchObject({
      message: "hoge",
      ticker: "ehehe",
    });
    expect(err.time).toBeLessThanOrEqual(Date.now());
  });

});
