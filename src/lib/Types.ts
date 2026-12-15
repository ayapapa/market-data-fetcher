/**
 * Configuration passed to the fetcher's constructor.
 */
export interface Config {
  /** 
   * 取得した市場データをキャッシュするか否か
   * デフォルトは、`true`.
   */
  cache?: boolean;

  /**
   * キャッシュ有効期間 in milliseconds。デフォルトは、10 * 60 * 1000(10分).
   */
  cacheExpiration?: number;

  /**
   * フェッチモード。
   * "parallel" の場合、複数銘柄のフェッチを並列で行う。
   * "sequential" の場合、複数銘柄のフェッチを順次行う。
   * デフォルトは、"parallel"。
   * ただし、フェッチ対象のAPI等が同時アクセスを禁止している場合は、"sequential" を指定する。
   * その場合、コンストラクタで指定された値が優先される。
   * デフォルトは、"parallel"。
   */
  fetchMode?: FetchMode;

  /**
   * フェッチ間隔（ミリ秒）。
   * 連続フェッチ(連続するgetPriceの呼び出し)において、フェッチ完了後の次のフェッチ開始までの待機時間。
   * 指定間隔に対して、20%程度のジッターを加えて待機する。したがって、500を指定した場合は、実際には400-600ミリ秒程度となる。
   * デフォルトは、500。
   */
  fetchInterval?: number;

  /** 
   * フェッチ処理を排他制御するか否か
   * デフォルトは、`true`.
   */
  lock?: boolean;

  /**
   * ロック取得までの最大待ち時間 in milliseconds. デフォルトは、10000(10秒).
   */
  lockTimeout?: number;

  /**
   * ロック処理の時間制限 in milliseconds。
   * ロック取得後からリリースまでにこの時間を超えた場合はエラー
   * デフォルトは、10000(10秒).
   */
  lockTtl?: number;

  /**
   * Logger
   */
  logger?: LogProvider;

  /**
   * @internal
   * デバッグモードか否か。Internal use.
   * デフォルトは、`false`.
   */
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

/** Options */
export type InternalOptions<O extends Options = Options> = O & InternalState;


/** Internal state. (For future use)*/
export interface InternalState {
  dataType: 'price' | 'candle';
};

/** Logger */
export type LogProvider = Pick<Console, 'trace' | 'debug' | 'log' | 'info' | 'warn' | 'error'> & {fatal?: (...args: unknown[]) => void};

/** Market type. */
export type MarketType = 'CRYPTO' | 'JPFUND' | 'JPSTOCK' | 'USSTOCK' | 'CURRENCY' | 'METAL' | 'UNKNOWN';

/**
 * 指定銘柄の価格情報を取得する。
 */
export interface Options {
  /**
   * キャッシュ更新フラグ。
   * true の場合、有効なキャッシュであっても、強制的に更新する。
   * デフォルトは、false。
   */
  refreshCache?: boolean;
  
  /**
   * キャッシュ有効期間 in milliseconds。デフォルトは、10 * 60 * 1000(10分).
   */
  cacheExpiration?: number;

  /**
   * ロック取得までの最大待ち時間 in milliseconds. デフォルトは、10000(10秒).
   */
  lockTimeout?: number;

  /**
   * ロック処理の時間制限 in milliseconds。
   * ロック取得後からリリースまでにこの時間を超えた場合はエラー
   * デフォルトは、10000(10秒).
   */
  lockTtl?: number;
}



