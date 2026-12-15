import { afterEach, beforeEach, describe, expect, /*expectTypeOf,*/ it, vi } from 'vitest';
import { InvalidArgument, MarketDataError, MarketDataFetchError, UnexpectedFetchedData  } from '../src/index.ts';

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
  });

  it('MarketDataFetchError', () => {
    const err = new MarketDataFetchError("hoge", { status: 404, statusText: "not found", ticker: "ehehe" });
    expect(err).toMatchObject({
      message: "hoge",
      ticker: "ehehe",
    });
    expect(err.time).toBeLessThanOrEqual(Date.now());
  });

  it('UnexpectedFetchedData', () => {
    const time = Date.now();
    const err = new UnexpectedFetchedData("hoge", { reason: 'unknown', ticker: "ehehe", time });
    expect(err).toMatchObject({
      message: "hoge",
      reason: 'unknown', 
      ticker: "ehehe",
      time
    });
  });

  it('InvalidArgument', () => {
    const err = new InvalidArgument(null, { argName: "hoge" });
    expect(err).toMatchObject({
      message: "Invalid argument.",
      argName: "hoge"
    });
  });

});

