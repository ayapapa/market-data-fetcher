import { REQUIRE } from './Contract.ts';
import { InvalidParameter } from './Errors.ts';
import { type CurrencyType } from './Types.ts';

export interface MaketDataOptions {
  code: string;
  name: string;
  currency?: CurrencyType;
};

/**
 * @internal
 * 銘柄相場情報の基本クラス
 */
export class MarketData {
  /**
   * @internal
   * @abstract
   * オブジェクトからインスタンスを生成するファクトリー
   * @param obj 
   */
  public static fromObject(_obj: Record<string, unknown>) {
    // v8 ignore next
    return null as unknown as MarketData; // 実装はサブクラスで行う
  }

  public readonly version: string = '0.1';
  public readonly code: string;
  public readonly name: string;
  public readonly currency: CurrencyType | undefined;

  /**
   * コンストラクタ―
   * @param code      銘柄コード
   * @param name      銘柄名
   * @param currency  通貨。"JPY", "USD"など。不明時はnull。
   */
  protected constructor(options: MaketDataOptions) {
    const { code, name, currency } = options;
    REQUIRE(typeof code === "string" && typeof name === "string", null, InvalidParameter, { name: '`code` or `name`'});
    REQUIRE(!currency || typeof currency === "string", null, InvalidParameter, { name: 'currency'});
    this.code     = code;
    this.name     = name;
    this.currency = currency;
  }

}

/**
 * @interface
 * 銘柄相場情報のオプション
 * @param code          銘柄コード
 * @param name          銘柄名
 * @param price         現在（または最新）価格
 * @param time          価格(price)成立時間(UTC Time[milliSec])
 * @param currency      通貨。"JPY", "USD"など。不明時はnull。
 * @param preClose      前日終値
 * @param preCloseTime  前日終値(preClose)成立時間(UTC Time[milliSec])
 * @param diff          前日比
 * @param rate          前日比率[%]
 */
export interface MaketPriceOptions extends MaketDataOptions {
  /** 現在（または最新）値 */
  price:    number;
  /** 
   * 前日終値
   * デフォルトは、priceと同値。 
   */
  preClose?: number;
  /** 価格成立時間(UTC Time[milliSec]) */
  time:     number;
  /**
   * 前日終値成立時間(UTC Time[milliSec])
   * デフォルトは、timeと同値 
   */
  preCloseTime?: number;
  /** 
   * 前日比
   * デフォルトは、前日終値と現在地から計算した値。
   */
  diff?: number;
  /**
   * 前日比率[%] 
   * デフォルトは、前日終値と現在地から計算した値。
   */
  rate?: number;
}

/**
 * 銘柄の価格情報
 */
export class MarketPrice extends MarketData {
  public readonly price: number;
  public readonly time: number;
  public readonly preClose: number;
  public readonly preCloseTime: number;
  public readonly diff: number;
  public readonly rate: number;
  public readonly origin?: MarketPrice | undefined;

  /**
   * コンストラクタ―
   */
  public constructor(options: MaketPriceOptions) {
    super(options);
    const { price, preClose, time, preCloseTime, diff, rate } = options;
    this.price        = price;
    this.preClose     = preClose ?? (diff != null ? price - diff : price);
    this.time         = time;
    this.preCloseTime = preCloseTime ?? time;
    this.diff         = diff ?? price - this.preClose;
    this.rate         = rate ?? (this.preClose !== 0 ? this.diff / this.preClose * 100 : 0);
    if ('origin' in options) {
      this.origin = options.origin as MarketPrice; 
    }
  }

  /**
   * 通貨換算結果を生成（targetに格納）する。
   * @param targetCurrency  換算先通貨種別。"JPY", "USD"など。エラーチェックは行わない
   * @param currentRate     現在の通貨レート。エラーチェックは行わない
   * @param preCloseRate    前日終値時点の通貨レート。省略時は、currentRateを利用
   */
  convertTo(targetCurrency: CurrencyType, currentRate: number, preCloseRate?: number) {
    preCloseRate = preCloseRate ?? currentRate;
    const target = structuredClone(this) as MaketPriceOptions;
    target.price     = this.price * currentRate;
    target.preClose  = this.preClose * preCloseRate;
    target.diff      = target.price - target.preClose;
    target.rate      = target.preClose > 0 ? target.diff / target.preClose * 100 : 0;
    target.currency  = targetCurrency;
    return MarketPrice.fromObject({ ...target, origin: this });
  }

  /**
   * オブジェクトからインスタンスを生成するファクトリー
   */
  static fromObject(obj: Record<string, unknown>) {
    REQUIRE(obj && typeof obj === "object", "引数不正");
    REQUIRE('code' in obj && typeof obj.code === "string", "引数不正");
    REQUIRE('name' in obj && typeof obj.name === "string", "引数不正");
    REQUIRE('price' in obj && typeof obj.price === "number", "引数不正");
    REQUIRE('time' in obj && typeof obj.time === "number", "引数不正");
    REQUIRE('currency' in obj === false || typeof obj.currency === "string" || obj.currency === undefined, "引数不正");
    REQUIRE('preClose' in obj === false || typeof obj.preClose === "number" || obj.preClose === undefined, "引数不正");
    REQUIRE('preCloseTime' in obj === false || typeof obj.preCloseTime === "number" || obj.preCloseTime === undefined, "引数不正");
    REQUIRE('diff' in obj === false || typeof obj.diff === "number" || obj.diff === undefined, "引数不正");
    REQUIRE('rate' in obj === false || typeof obj.rate === "number" || obj.rate === undefined, "引数不正");
    return new MarketPrice(obj as unknown as MaketPriceOptions);
  }
}
