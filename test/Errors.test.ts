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
