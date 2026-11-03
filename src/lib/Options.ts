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

export type FetchMode = "parallel" | "sequential";

export interface Options {
  refreshCache?: boolean;
  fetchMode?: FetchMode;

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

