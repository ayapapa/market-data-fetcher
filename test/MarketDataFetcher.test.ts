import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest';
import { type Config, type CurrencyType, type FetchMode, type FetchRequest, type FetchResponse, type LogProvider, type MarketType, type Options,  } from "../src/lib/Types.ts";
import { MarketDataFetcher } from "../src/lib/MarketDataFetcher.ts";
import { MarketDataError } from '../src/lib/Errors.ts';
import { MarketPrice, type MaketPriceOptions } from '../src/lib/MarketPrice.ts';
import { MarketTypeMap, type MarketInterface } from '../src/lib/MarketInterface.ts';
import { MarketClassification } from '../src/lib/MarketClassification.ts';

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

class TestFetcher extends MarketDataFetcher implements MarketInterface {

  public readonly marketType: MarketType = 'JPSTOCK';

  constructor(config: Config = {}) {
    super(config);
    MarketTypeMap.set(TestFetcher, this.marketType);
  }

  public async getPrice(ticker: string | string[], options: Options = {}): Promise<(MarketPrice | MarketDataError | (MarketPrice | MarketDataError)[])> {
    return super._getData(ticker, options);
  }

  protected async _buildPrice(response: FetchResponse, _options: Options): Promise<[MarketPrice | MarketDataError, boolean]> {
    const mpOpt: MaketPriceOptions = {
      code: response.code,
      currency: 'JPY',
      name: "Softbank Group",
      price: 9999,
      preClose: 9998,
      time: Date.now(),
      preCloseTime: Date.now()
    }; 
    return [new MarketPrice(mpOpt), false];
  }

  protected _buildRequest(code: string, _options: Options): FetchRequest | null {
    const request: FetchRequest = {
      code: String(code).toUpperCase(),
      key: `toreaezuKey_${code}`,
      url: `https://query1.finance.yahoo.com/v8/finance/chart/${code}.T?interval=1h&range=5d`,

    };
    return request;
  }

  protected _isValidCode(code: string): boolean {
    return MarketClassification.isJpStock(code);
  }
}

describe('MarketDataFetcher test.', () => {

  it('new', () => {
    const fetcher = new TestFetcher();
    expect(fetcher).toBeDefined();
    expect(fetcher.getPrice).toBeDefined();
    expect(fetcher.marketType).toBe('JPSTOCK');
  });

  it('new(null)', () => {
    // nullは、undefinedと同等扱いされる
    const fetcher = new TestFetcher(null as any);
    expect(fetcher).toBeDefined();
    expect(fetcher.getPrice).toBeDefined();
    expect(fetcher.marketType).toBe('JPSTOCK');
  });

  it('getPrice', async () => {
    const code = '9984';
    const fetcher = new TestFetcher();
    const price = await fetcher.getPrice(code);
    expect(price).toMatchObject({
      code: code,
      currency: 'JPY',
      name: "Softbank Group",
      price: 9999,
      preClose: 9998,
    });
  });

  it('getPrice(null)', async () => {
    const code = null;
    const fetcher = new TestFetcher();
    try {
      await fetcher.getPrice(code as any);
    }
    catch (err) {
      expect(err).instanceOf(TypeError);
      expect(err).toMatchObject({
        code: 'ERR_INVALID_ARG_TYPE',
        message: "[REQUIRE] Invalid parameter.",
        name: "`code` or `codes`",
      });
    }
  });

});