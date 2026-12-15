import { REQUIRE } from './Contract.ts';
import { InvalidArgument } from './Errors.ts';
import { type CurrencyType } from './Types.ts';

/** Parameters passed to the constructor of `MarketData`. */
export interface MaketDataParams {
  ticker: string;
  name: string;
  currency?: CurrencyType;
};

/** Base class for market data. */
export class MarketData {
  /**
   * @internal
   * @abstract
   * A factory that creates instances from objects.
   * @param obj Object.
   */
  public static fromObject(_obj: Record<string, unknown>) {
    // v8 ignore next
    return null as unknown as MarketData; // Implementation is performed in the subclass.
  }

  /** version of this class. */
  public readonly version: string = '0.1';
  /** Ticker symbol. */
  public readonly ticker: string;
  /** Name of the security corresponding to the ticker symbol. */
  public readonly name: string;
  /** Currency for the price. */
  public readonly currency: CurrencyType | undefined;

  /**
   * Constructor.
   * @param params  Parameter. 
   */
  protected constructor(params: MaketDataParams) {
    const { ticker, name, currency } = params;
    REQUIRE(typeof ticker === "string" && typeof name === "string", "Invalid argument.", InvalidArgument, { name: '`ticker` or `name`'});
    REQUIRE(!currency || typeof currency === "string", "Invalid argument.", InvalidArgument, { name: 'currency'});
    this.ticker     = ticker;
    this.name     = name;
    this.currency = currency;
  }

}

/**
 * @interface
 * Parameters passed to the constructor of `MarketPrice`.
 */
export interface MaketPriceParams extends MaketDataParams {
  /** Current (or latest) price. */
  price: number;
  /** Previous day's closing price. Defaults to the same value as `price`. */
  preClose?: number;
  /** Date and time when the price was established (UTC time in milliseconds). */
  time: number;
  /** Date and time at which the previous day's closing price was established (UTC time in milliseconds). Defaults to the same value as 'time'. */
  preCloseTime?: number;
  /** Change from previous day. Default is calculated based on the previous day's closing price and the current price. */
  diff?: number;
  /** Percentage change from previous day [%]. Default is calculated based on the previous day's closing price and the current price. */
  rate?: number;
}

/**
 * Price information for a security.
 */
export class MarketPrice extends MarketData {
  /** Current (or latest) price. */
  public readonly price: number;
  /** Date and time when the price was established (UTC time in milliseconds). */
  public readonly time: number;
  /** Previous day's closing price. */
  public readonly preClose: number;
  /** Date and time at which the previous day's closing price was established (UTC time in milliseconds). */
  public readonly preCloseTime: number;
  /** Change from previous day. */
  public readonly diff: number;
  /** Percentage change from previous day [%]. */
  public readonly rate: number;
  /** Original information that is stored when a currency conversion is performed. */
  public readonly origin?: MarketPrice | undefined;

  /**
   * Constructor
   * @param params  - Parameters.
   */
  public constructor(params: MaketPriceParams) {
    super(params);
    const { price, preClose, time, preCloseTime, diff, rate } = params;
    this.price        = price;
    this.preClose     = preClose ?? (diff != null ? price - diff : price);
    this.time         = time;
    this.preCloseTime = preCloseTime ?? time;
    this.diff         = diff ?? price - this.preClose;
    this.rate         = rate ?? (this.preClose !== 0 ? this.diff / this.preClose * 100 : 0);
    if ('origin' in params) {
      this.origin = params.origin as MarketPrice; 
    }
  }

  /**
   * Generate the currency conversion result (and store it in `target`).
   * @param targetCurrency  - The target currency (e.g., "JPY", "USD"). No error checking is performed. 
   * @param currentRate     - The current currency exchange rate. No error checking is performed. 
   * @param preCloseRate    - The currency exchange rate at the previous day's close. If omitted, `currentRate` is used.
   * @returns Instance of `MarketPrice`.
   */
  public convertTo(targetCurrency: CurrencyType, currentRate: number, preCloseRate?: number): MarketPrice {
    preCloseRate = preCloseRate ?? currentRate;
    const target = structuredClone(this) as MaketPriceParams;
    target.price     = this.price * currentRate;
    target.preClose  = this.preClose * preCloseRate;
    target.diff      = target.price - target.preClose;
    target.rate      = target.preClose > 0 ? target.diff / target.preClose * 100 : 0;
    target.currency  = targetCurrency;
    return MarketPrice.fromObject({ ...target, origin: this });
  }

  /** @internal A factory that creates instances from objects. */
  static fromObject(obj: Record<string, unknown>) {
    REQUIRE(obj && typeof obj === "object"
      && 'ticker' in obj && typeof obj.ticker === "string"
      && 'name' in obj && typeof obj.name === "string"
      && 'price' in obj && typeof obj.price === "number"
      && 'time' in obj && typeof obj.time === "number"
      && ('currency' in obj === false || typeof obj.currency === "string" || obj.currency === undefined)
      && ('preClose' in obj === false || typeof obj.preClose === "number" || obj.preClose === undefined)
      && ('preCloseTime' in obj === false || typeof obj.preCloseTime === "number" || obj.preCloseTime === undefined)
      && ('diff' in obj === false || typeof obj.diff === "number" || obj.diff === undefined)
      && ('rate' in obj === false || typeof obj.rate === "number" || obj.rate === undefined), "Invalid argument.", InvalidArgument, {
        name: obj
      });
    return new MarketPrice(obj as unknown as MaketPriceParams);
  }
}
