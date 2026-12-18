/**
 * Configuration passed to the fetcher's constructor.
 */
export interface Config {
  /** Whether or not to cache the acquired market data. Default is `true`.  */
  cache?: boolean;

  /** Cache TTL in milliseconds. Default is 10 * 60 * 1000 (10 minutes). */
  cacheTtl?: number;

  /**
   * Fetch mode. 
   * If set to "parallel," data for multiple assets is fetched in parallel. 
   * If set to "sequential," data for multiple assets is fetched sequentially. 
   * The default is "parallel". 
   * Please specify "sequential" if the target API or similar service prohibits simultaneous access. 
   * In such cases, the value specified in the constructor takes precedence. 
   * The default is "parallel".
   */
  fetchMode?: FetchMode;

  /**
   * Fetch interval (in milliseconds). 
   * The waiting period between the completion of one fetch (a call to `getPrice`) and the start of the next in a sequence of consecutive fetches. 
   * A jitter of approximately 20% is added to the specified interval. For example, if 500 is specified, the actual interval will be in the range of 400–600 milliseconds. 
   * The default value is 500.
   */
  fetchInterval?: number;

  /** Whether to apply exclusive control to fetch operations. Defaults to `true`. */
  lock?: boolean;

  /** Maximum wait time to acquire a lock, in milliseconds. Default is 10,000 (10 seconds). */
  lockTimeout?: number;

  /**
   * Time limit for lock operations (in milliseconds). 
   * An error occurs if the duration from acquiring the lock to releasing it exceeds this limit.
   * The default value is 10,000 (10 seconds).
   */
  lockTtl?: number;

  /** Logger. Defauls is {@link DefaultLogger} */
  logger?: LogProvider;

  /** @internal Debug mode. Default is `false`. */
  _debug?: boolean;
}

/** Currency type. */
export type CurrencyType = 'JPY' | 'USD';

/** Fetch mode. */
export type FetchMode = "parallel" | "sequential";

/**
 * Fetch request.
 * @interface FetchRequest
 */
export interface FetchRequest {
  /** URL */
  url: string;
  /** Cache key. */
  key: string;
  /** Ticker symbol. */
  ticker: string;
  /** Headers. */
  headers?: Record<string, string>;
}

/**
 * Fetch response.
 * @interface FetchResponse
 */
export interface FetchResponse {
  /** Status */
  status: number;
  /** Status text. */
  statusText: string;
  /** Body test. */
  bodyText: string;
  /** Ticker symbol. */
  ticker: string;
  /** Cache key. */
  key: string;
  /** Response time. */
  time: number;
  /** Error flag. */
  error?: boolean;
  /** Error message. */
  errorMsg?: string;
}

/** Internal configuration */
export type InternalConfig = Config  & { marketType: MarketType };

/** Internal options */
export type InternalOptions<O extends Options = Options> = O & InternalState;

/** Internal state. */
export interface InternalState {
  dataType: 'price' | 'candle';
  ticker: string | string[];
};

/** Logger */
export type LogProvider = Pick<Console, 'trace' | 'debug' | 'log' | 'info' | 'warn' | 'error'> & {fatal?: (...args: unknown[]) => void};

/** Market type. */
export type MarketType = 'CRYPTO' | 'JPFUND' | 'JPSTOCK' | 'USSTOCK' | 'CURRENCY' | 'METAL' | 'UNKNOWN';

/** Options for fetching market price information. */
export interface Options extends Pick<Config, 'cacheTtl' | 'lockTimeout' | 'lockTtl'> {
  /**
   * Cache refresh flag. 
   * If set to `true`, the cache is forced to update, even if it is currently valid. 
   * Defaults to `false`.
   */
  refreshCache?: boolean;
}
