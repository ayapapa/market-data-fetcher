import { REQUIRE } from './Contract.ts';

/**
 * Error code.
 * - ERR_FETCH_RESPONSE: An error occurred while fetching data.
 * - ERR_INVALID_ARGUMENT: Invalid argument is specified.
 * - ERR_UNEXPECTED_FETCHED_DATA: The response data is not as expected.
 * - ERR_MARKET_DATA: Other error.
 */
export type MarketDataErrorCode = 'ERR_MARKET_DATA' | 'ERR_INVALID_ARGUMENT' | 'ERR_FETCH_RESPONSE' | 'ERR_UNEXPECTED_FETCHED_DATA';

/**
 * Basic error class for market data fetcher.
 */
export class MarketDataError extends Error {
  /** Error code. */
  readonly code: MarketDataErrorCode;
  /** Error occurrence time. */
  readonly time: number;
  /** Ticker code for a security. */
  readonly ticker: string | string[] | undefined;
  /** @internal Error flag for data caching. */
  readonly error: boolean = true;
  /** @internal Error message flag for data caching. */
  readonly errorMsg: string;

  /**
   * Constructor
   * @param msg     - Error message.
   * @param params  - Parameter.
   * @param params.code   - Error code.
   * @param params.ticker - Ticker code for a security.
   * @param params.time   - UTC time in milliseconds. Default is current time.
   */
  constructor(msg: string, params?: { code?: MarketDataErrorCode, ticker?: string | string[], time?: number }) {
    super(msg);
    this.code     = params?.code ?? 'ERR_MARKET_DATA';
    this.time     = params?.time ?? Date.now();
    this.ticker   = params?.ticker;
    this.errorMsg = msg;
  }

  /**
   * Factory that creates instances from objects.
   * @param obj - An object with the properties {errorMsg, code, ticker, time}.
   * @returns An instance of MarketDataError.
   */
  public static fromObject(obj: Record<string, unknown>) {
    REQUIRE(obj && typeof obj === "object"
      && 'errorMsg' in obj && typeof obj.errorMsg === "string"
      && 'code' in obj && typeof obj.code === "string"
      && 'ticker' in obj && typeof obj.ticker === "string"
      && 'time' in obj && typeof obj.time === "number" , "Invalid argument.", InvalidArgument, { name: 'obj'});

    return new MarketDataError(obj.errorMsg as string, {
      code: obj.code as MarketDataErrorCode,
      ticker: obj.ticker as string,
      time: obj.time as number
    });
  }
}

/** Invalid argument error. */
export class InvalidArgument extends MarketDataError {
  /** Arugument name. */
  readonly argName: string | undefined;
  /**
   * Constructor
   * @param msg     - Error message. 
   * @param params  - Parameters.
   * @param params.argName  - Argument name.
   */
  constructor(msg?: string | null, params?: { argName: string }) {
    super(msg ?? "Invalid argument.", { code: 'ERR_INVALID_ARGUMENT' });
    this.argName = params?.argName;
  }
}

/**
 * An error thrown when an issue occurs during market data fetching, or when the response data does not match expectations. 
 * If an instance of this class is thrown, the error details are cached;
 * consequently, no further fetch requests will be issued for the duration of the cache's validity period.
 */
export class MarketDataFetchError extends MarketDataError {
  /** Fetch response status */
  readonly status: number;
  /** Fetch response status text */
  readonly statusText: string;

  /**
   * Constructor
   * @param msg     - Error message. 
   * @param params  - Parameter.
   * @param params.status     - Fetch response status.
   * @param params.statusText - Fetch response status text.
   * @param params.ticker - Ticker code for a security.
   * @param params.time   - UTC time in milliseconds. Default is current time.
   */
  constructor(msg: string, params: { status: number, statusText: string, ticker: string, time?: number }) {
    super(msg, { code: 'ERR_FETCH_RESPONSE', ...params });
    this.status = params.status;
    this.statusText = params.statusText;
  }
}

/**
 * An error thrown when an issue occurs during market data fetching, or when the response data does not match expectations. 
 * If an instance of this class is thrown, the error details are cached;
 * consequently, no further fetch requests will be issued for the duration of the cache's validity period.
 */
export class UnexpectedFetchedData extends MarketDataError {
  /** Reason for data irregularities. */
  readonly reason: string | undefined;
  /**
   * Constructor
   * @param msg     - Error message. 
   * @param params  - Parameter.
   * @param params.reason - Reason for data irregularities
   * @param params.ticker - Ticker code for a security.
   * @param params.time   - UTC time in milliseconds. Default is current time.
   */
  constructor(msg: string, params: { reason?: string, ticker: string, time?: number }) {
    super(msg, { code: 'ERR_UNEXPECTED_FETCHED_DATA', ...params });
  }
}

