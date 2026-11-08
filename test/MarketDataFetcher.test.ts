import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type Config, type FetchRequest, type FetchResponse, type Options,  } from "../src/lib/Types.ts";
import { MarketDataFetcherBase } from "../src/lib/MarketDataFetcherBase.ts";
import { InvalidParameter, MarketDataError } from '../src/lib/Errors.ts';
import { MarketPrice, /*type MaketPriceOptions*/ } from '../src/lib/MarketPrice.ts';
//import { type MarketDataFetcherInterface } from '../src/lib/MarketDataFetcherInterface.ts';
import { MarketClassification } from '../src/lib/MarketClassification.ts';
import { buildUrl } from '../src/lib/Util.ts';
import { VERIFY } from '../src/lib/Contract.ts';
import { MarketDataFetchError } from '../src/lib/Errors.ts';

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

class TestFetcher extends MarketDataFetcherBase {

  constructor(config: Config = {}) {
    super({ ...config, marketType: 'JPSTOCK' });
  }

  protected _buildPrice(response: FetchResponse, _options: Options): MarketPrice | MarketDataError {
    try {
      const json = JSON.parse(response.bodyText);
      // 構造チェック
      VERIFY(
        json && json.chart && json.chart.result &&
        Array.isArray(json.chart.result) && json.chart.result.length > 0 && json.chart.result[0].meta,
        "価格情報取得失敗。YahooFinanceAPIの仕様変更の可能性",
        MarketDataFetchError
      );

      // 各値を取り出す
      const meta = json.chart.result[0].meta;
      const code = String(response.code);
      const currency = meta.currency;
      const name = meta.longName ? meta.longName : meta.shortName;
      //let price, preClose, time, preCloseTime;
      // 時間指定なしのときは、meta情報から価格情報を作成する
      //if (!config.qParams.period2) {
        const price = meta.regularMarketPrice;
        const preClose = meta.previousClose ?? meta.chartPreviousClose;
        const time = meta.regularMarketTime * 1000;

        // tpsがundefniedあるいはtps.lengthが2未満0
        const preCloseTime = (meta.tradingPeriods == null || meta.tradingPeriods.length < 2) 
          ? 0 
          : meta.tradingPeriods[meta.tradingPeriods.length - 2][0].end * 1000;
      //}
      // 時間指定時は、履歴情報から現在価格情報のみを作成する（前日終値は未定義とする）
      /*else { 
        const timestamp   = json.chart.result[0].timestamp;
        const quote       = json.chart.result[0].indicators.quote[0];
        [price, time] = this._buildPriceUsingHistory(quote, timestamp, config);
        preClose = 0;
        //[preClose, preCloseTime] = this._buildPreCloseUsingHistory(quote, timestamp, config);
        // ★★★ _preCloseTime()　で、時間は取れるようにしているが、、要チェック！！
        // 本機能は、内部使用前提として、このまま放置でも良いが、、、
        // 実装方法：現在価格確定時間から、12時間前の履歴最後のclose値をとる。ただし、ドル円や仮想通貨は、前日２３時としているので、それぞれのonBuildPrice()にて実現すべし
        // そのため、_buildPreCloseUsingHistoryは不要、もしくは、株のときだけの、トレーディングend時間を探索する
        // 仮想通貨と通貨ペアも、共通化できるはず。。

      }*/
      VERIFY(price && /*preClose &&*/ name, 
        "価格情報取得失敗。YahooFinanceAPIの仕様変更の可能性", MarketDataFetchError);
      const diff = price - preClose;
      const rate = preClose === 0 ? 0 : diff / preClose * 100;
      const p = new MarketPrice({code, name, price, time, currency, preClose, preCloseTime, diff, rate});
      return p;
      //return this._onBuildPrice(price, json, config);
    }
    catch (err) {
      if (err instanceof MarketDataError) throw err;
      else throw new MarketDataFetchError(err instanceof Error ? err.message : String(err), response.code);
    }

     /*
    const mpOpt: MaketPriceOptions = {
      code: response.code,
      currency: 'JPY',
      name: "Softbank Group",
      price: 9999,
      preClose: 9998,
      time: Date.now(),
      preCloseTime: Date.now()
    }; 
    return new MarketPrice(mpOpt);
    */
  }

  protected _buildPriceRequest(code: string, _options: Options): FetchRequest | null {
    const params = { interval: '1h', range: '5d' };
    const url = buildUrl(`https://hogehoge.com/api/v10/${code}.T`, params);
    const key = `toreaezuKey_${code}_${JSON.stringify(params)}`
    const request: FetchRequest = {
      code: String(code).toUpperCase(),
      key,
      url,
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
    const fetcher = new TestFetcher(null as unknown as Config);
    expect(fetcher).toBeDefined();
    expect(fetcher.getPrice).toBeDefined();
    expect(fetcher.marketType).toBe('JPSTOCK');
  });

  async function testWithMockFetch(cb: () => Promise<void>, errorCb: (err: unknown) => void, body: (string | Record<string, unknown>) = { body: "", status: 404 }) {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      typeof body === 'string' 
      ? new Response(body, {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        },
      })
      : new Response(body.body as string, {
        status: body.status as number,
        statusText: 'NOT FOUND.',
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    );
    try {
      await cb();
    }
    catch (err) {
      errorCb(err);
    }
    finally {
      fetchMock.mockRestore();
    }
  }

  it('getPrice', async () => {
    const mockBody = mockData[9984];
    await testWithMockFetch(async () => {
      const code = '9984';
      const fetcher = new TestFetcher();
      const price = await fetcher.getPrice(code);
      expect(price).toMatchObject({
        code: code,
        currency: 'JPY',
        diff: -289,
        name: "SoftBank Group Corp.",
        price: 3980,
        preClose: 4269,
        tieme: 1793860200000,
        preCloseTime: 1793773800000,
        version: '0.1'
      });
    }, () => {}, mockBody);
  });

  it('getPrice-array', async () => {
    const mockBody = mockData[9984];
    await testWithMockFetch(async () => {
      const code = '9984';
      const fetcher = new TestFetcher();
      const price = await fetcher.getPrice([code]);
      expect(price).toMatchObject([{
        code: code,
        currency: 'JPY',
        diff: -289,
        name: "SoftBank Group Corp.",
        price: 3980,
        preClose: 4269,
        tieme: 1793860200000,
        preCloseTime: 1793773800000,
        version: '0.1'
      }]);
    }, () => {}, mockBody);
  });

  it('Error: getPrice(null)', async () => {
    const fetcher = new TestFetcher();
    await testWithMockFetch(async () => {
      await fetcher.getPrice(null as unknown as string)
    }, err => {
      expect(err).instanceOf(InvalidParameter);
      expect(err).toMatchObject({
        ecode: 'ERR_INVALID_ARG_TYPE',
        message: "[REQUIRE] Invalid parameter.",
        name: "`code` or `codes`",
      });
    }, { ok: false });
  });

  it('Error: getPrice', async () => {
    //const mockBody = mockData['error'];
    await testWithMockFetch(async () => {
      const code = '9999';
      const fetcher = new TestFetcher();
      const price = await fetcher.getPrice(code);
      //console.log(err);
      expect(price).toMatchObject({
        code: "9999",
        error: true,
        errorMsg: "HTTP 404 NOT FOUND.Error!",
     });
    }, (err) => {
      console.log(err);
    }, { 
      body: "Error!", 
      status: 404 
    });
  });


const mockData ={
  '9984': `{
    "chart": {
    "result": [
    {
    "meta": {
    "currency": "JPY",
    "symbol": "9984.T",
    "exchangeName": "JPX",
    "fullExchangeName": "Tokyo",
    "instrumentType": "EQUITY",
    "firstTradeDate": 946944000,
    "regularMarketTime": 1793860200,
    "hasPrePostMarketData": false,
    "gmtoffset": 32400,
    "timezone": "JST",
    "exchangeTimezoneName": "Asia/Tokyo",
    "regularMarketPrice": 3980,
    "regularMarketChangePercent": -6.77,
    "fulldayPrice": 3980,
    "fulldayChange": -289,
    "fulldayChangePercent": -6.77,
    "fiftyTwoWeekHigh": 9074,
    "fiftyTwoWeekLow": 3365,
    "regularMarketDayHigh": 4215,
    "regularMarketDayLow": 3930,
    "regularMarketVolume": 59524600,
    "longName": "SoftBank Group Corp.",
    "shortName": "SOFTBANK GROUP CORP",
    "chartPreviousClose": 4765,
    "previousClose": 4269,
    "scale": 3,
    "priceHint": 2,
    "currentTradingPeriod": {
    "pre": {
      "timezone": "JST",
      "start": 1793836800,
      "end": 1793836800,
      "gmtoffset": 32400
    },
    "regular": {
      "timezone": "JST",
      "start": 1793836800,
      "end": 1793860200,
      "gmtoffset": 32400
    },
    "post": {
      "timezone": "JST",
      "start": 1793860200,
      "end": 1793860200,
      "gmtoffset": 32400
    }
    },
    "tradingPeriods": [
    [
    {
      "timezone": "JST",
      "start": 1793232000,
      "end": 1793255400,
      "gmtoffset": 32400
    }
    ],
    [
    {
      "timezone": "JST",
      "start": 1793318400,
      "end": 1793341800,
      "gmtoffset": 32400
    }
    ],
    [
    {
      "timezone": "JST",
      "start": 1793577600,
      "end": 1793601000,
      "gmtoffset": 32400
    }
    ],
    [
    {
      "timezone": "JST",
      "start": 1793750400,
      "end": 1793773800,
      "gmtoffset": 32400
    }
    ],
    [
    {
      "timezone": "JST",
      "start": 1793836800,
      "end": 1793860200,
      "gmtoffset": 32400
    }
    ]
    ],
    "dataGranularity": "1h",
    "range": "5d",
    "validRanges": [
      "1d",
      "5d",
      "1mo",
      "3mo",
      "6mo",
      "1y",
      "2y",
      "5y",
      "10y",
      "ytd",
      "max"
    ]
    },
    "timestamp": [
      1793232000,
      1793235600,
      1793239200,
      1793242800,
      1793246400,
      1793250000,
      1793253600,
      1793318400,
      1793322000,
      1793325600,
      1793329200,
      1793332800,
      1793336400,
      1793340000,
      1793577600,
      1793581200,
      1793584800,
      1793588400,
      1793592000,
      1793595600,
      1793599200,
      1793750400,
      1793754000,
      1793757600,
      1793761200,
      1793764800,
      1793768400,
      1793772000,
      1793836800,
      1793840400,
      1793844000,
      1793847600,
      1793851200,
      1793854800,
      1793858400,
      1793860200
    ],
    "indicators": {
    "quote": [
    {
    "open": [
      4753,
      4732,
      4675,
      4601,
      4672,
      4752,
      4742,
      4485,
      4536,
      4477,
      4480,
      4468,
      4497,
      4478,
      4277,
      4336,
      4357,
      4385,
      4407,
      4406,
      4419,
      4314,
      4179,
      4039,
      3992,
      4007,
      4074,
      4204,
      3988,
      4107,
      4053,
      4054,
      4021,
      3980,
      3957,
      3980
    ],
    "high": [
      4803,
      4780,
      4696,
      4691,
      4758,
      4773,
      4760,
      4597,
      4537,
      4478,
      4485,
      4502,
      4517,
      4488,
      4383,
      4473,
      4394,
      4434,
      4449,
      4429,
      4434,
      4331,
      4185,
      4104,
      4020,
      4096,
      4248,
      4254,
      4166,
      4116,
      4071,
      4083,
      4034,
      4002,
      3977,
      3980
    ],
    "volume": [
      0,
      10242900,
      3217900,
      4110300,
      5376500,
      5784200,
      2595300,
      0,
      8828800,
      2414500,
      3708600,
      3482200,
      4166700,
      2123200,
      0,
      7566300,
      3060000,
      3542300,
      3340400,
      3586900,
      2092400,
      0,
      9018500,
      4652000,
      7318200,
      7271900,
      9098700,
      3469700,
      22101000,
      10884300,
      2912000,
      3546000,
      5600100,
      7235000,
      3478800,
      0
    ],
    "low": [
      4673,
      4594,
      4642,
      4582,
      4660,
      4721,
      4733,
      4464,
      4408,
      4433,
      4423,
      4446,
      4466,
      4465,
      4274,
      4335,
      4343,
      4365,
      4397,
      4383,
      4402,
      4081,
      4035,
      4012,
      3967,
      3989,
      4074,
      4201,
      3977,
      3995,
      4021,
      4014,
      3976,
      3939,
      3950,
      3980
    ],
    "close": [
      4732,
      4675,
      4655,
      4673,
      4753,
      4741,
      4751,
      4535,
      4476,
      4470,
      4469,
      4497,
      4479,
      4479,
      4336,
      4358,
      4353,
      4407,
      4406,
      4420,
      4407,
      4179,
      4039,
      4012,
      4007,
      4074,
      4203,
      4247,
      4107,
      4054,
      4053,
      4022,
      3980,
      3956,
      3967,
      3980
    ]
    }
    ]
    }
    }
    ],
    "error": null
    }
  }`
};

});