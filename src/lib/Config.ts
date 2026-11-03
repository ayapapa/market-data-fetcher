import { type LogProvider } from './Types.ts';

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
