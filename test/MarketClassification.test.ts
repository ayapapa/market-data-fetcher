import { afterEach, beforeEach, describe, expect, /*expectTypeOf,*/ it, vi } from 'vitest';
import { MarketClassification } from '../src/index.ts';

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('MarketClassification test.', () => {

  it('MarketClassification.classify', () => {
    expect(MarketClassification.classify('9984')).toBe('JPSTOCK');
    expect(MarketClassification.classify('META')).toBe('USSTOCK');
    expect(MarketClassification.classify('XAU')).toBe('METAL');
    expect(MarketClassification.classify('XEM')).toBe('CRYPTO');
    expect(MarketClassification.classify('USDJPY')).toBe('CURRENCY');
    expect(MarketClassification.classify('0231118A')).toBe('JPFUND');
    expect(MarketClassification.classify('HOGEHOGEHOGEHOGEHOGEHOGEHOGEHOGE')).toBeUndefined();

  });

});
