import { afterEach, beforeEach, describe, expect, /*expectTypeOf,*/ it, vi } from 'vitest';
import { MarketPrice  } from '../src/index.ts';

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('MarketPrice test.', () => {

  it('fromObject', () => {
    const time = Date.now();
    const err = MarketPrice.fromObject({
      ticker: "hoge",
      name: "name",
      price: 1234,
      time,
      preClose: undefined,
      preCloseTime: undefined,
      currency: undefined,
      diff: undefined,
      rate: undefined,
    });
    expect(err).toMatchObject({
      ticker: "hoge",
      name: "name",
      price: 1234,
      time,
      preClose: err.price,
      preCloseTime: err.time,
      currency: undefined,
      diff: err.price - err.preClose,
      rate: (err.price - err.preClose) / err.preClose * 100,
    });
  });

  it('fromObject 2', () => {
    const time = Date.now();
    const origin = new MarketPrice({ ticker: "mumu", name: "uuu", price: 8888, time});
    const err = MarketPrice.fromObject({
      ticker: "hoge",
      name: "name",
      price: 0,
      time,
      preClose: undefined,
      preCloseTime: undefined,
      currency: undefined,
      diff: 0,
      rate: undefined,
      origin
    });
    expect(err).toMatchObject({
      ticker: "hoge",
      name: "name",
      price: 0,
      time,
      preClose: err.price - err.diff,
      preCloseTime: err.time,
      currency: undefined,
      diff: 0,
      rate: 0,
      origin
    });
  });

  it('convertTo', () => {
    const time = Date.now();
    const origin = new MarketPrice({ ticker: "mumu", name: "uuu", price: 8888, time, currency: 'USD'});
    const converted = origin.convertTo('JPY', 158, 158);
    expect(converted).toMatchObject({
      version: "0.1",
      ticker: "mumu",
      name: "uuu",
      currency: "JPY",
      price: 1404304,
      time,
      preClose: 1404304,
      preCloseTime: time,
      diff: 0,
      rate: 0,
      origin,
    })
  });

  it('convertTo 2', () => {
    const time = Date.now();
    const origin = new MarketPrice({ ticker: "mumu", name: "uuu", price: 0, time, currency: 'USD'});
    const converted = origin.convertTo('JPY', 158);
    expect(converted).toMatchObject({
      version: "0.1",
      ticker: "mumu",
      name: "uuu",
      currency: "JPY",
      price: 0,
      time,
      preClose: 0,
      preCloseTime: time,
      diff: 0,
      rate: 0,
      origin,
    })
  });

});
