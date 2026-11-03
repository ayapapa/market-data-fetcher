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
 * フェッチ対象のURLと生成データのキャッシュKeyなど
 * @interface FetchRequest
 */
export interface FetchRequest {
  url: string;
  key: string;
  code: string | string[];
  headers?: Record<string, string>;
}

/**
 * フェッチ結果
 * @interface FetchResponse
 */
export interface FetchResponse {
  status: number;
  statusText: string;
  bodyText: string;
  code: string | string[];
  key: string;
  time: number;
  error?: boolean;
  errorMsg?: string;
}

/** Logger */
export type LogProvider = Pick<Console, 'trace' | 'debug' | 'log' | 'info' | 'warn' | 'error'> & {fatal?: (...args: unknown[]) => void};

/** Market type. */
export type MarketType = 'CRYPTO' | 'JPFUND' | 'JPSTOCK' | 'USSTOCK' | 'CURRENCY' | 'METAL' | 'UNKNOWN';

    /**
     * 指定銘柄の価格情報を取得する。
     * @param {string | string[]}   tickers      銘柄コード、または、銘柄コード配列。  
     * @param {Object.<string, *>}  [options] 任意のキーを持ちうるオプションオブジェクト。
     * コンストラクト時に渡されたオプションの同名キーがある場合は、本値が優先される。代表的なキー:
     * - refresh: boolean型。キャッシュ更新フラグ。省略時はfalse。true指定時はキャッシュされた株価情報を無効化する。
     * - cacheExpirationTimeInSec: number型。キャッシュ有効期間[秒] 。省略時は300。
     * - lockTimeoutInSec: number型。ロック取得までの最大待ち時間[秒]。排他制御不要時は0未満を指定。デフォルトは、コンストラクタに渡された値。
     * - muteFetchExceptions: boolean型。フェッチ時エラー(HTTPエラー、レスポンス解析エラー)時の例外抑止フラグ。
     *    true の場合、レスポンス コードが失敗を示しても例外をスローしない。デフォルトはtrue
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



