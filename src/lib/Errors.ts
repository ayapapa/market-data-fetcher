import { REQUIRE } from './Contract.ts';
  
export class InvalidParameter extends Error {
  constructor(msg: string | null, param: { name: string }) {
    msg = msg || "Invalid pamameter."
    super(msg);
    Object.assign(this, param, { code: 'EINVAL' });
  }
}

/**
 * 金融資産取得時のエラー（例外）クラス。
 */
export class MarketDataError extends Error {
  readonly time: number;
  readonly code: string | string[];
  readonly error: boolean;
  readonly errorMsg: string; // データキャッシュ用

  /**
   * コンストラクタ
   * @param msg   エラー文字列
   * @param code  銘柄コードまたは銘柄コード。
   * @param time  UTC時刻。デフォルトは、現在時刻。
   */
  constructor(msg: string, code: string | string[] , time = Date.now()) {
    super(msg);
    this.time     = time;
    this.code     = code;
    this.error    = true;
    this.errorMsg = msg;
  }

  /**
   * オブジェクトからインスタンスを生成するファクトリー
   * @param {object} obj {errorMsg, code, time}をプロパティに持つオブジェクト
   * @return {MarketDataError}
   */
  static fromObject(obj: Record<string, unknown>) {
    REQUIRE(obj && typeof obj === "object", "引数不正");
    REQUIRE('errorMsg' in obj && typeof obj.errorMsg === "string", "引数不正");
    REQUIRE('code' in obj && (typeof obj.code === "string" || Array.isArray(obj.code)), "引数不正");
    REQUIRE('time' in obj && typeof obj.time === "number", "引数不正");
    return new MarketDataError(
      obj.errorMsg as string,
      obj.code as string | string[],
      obj.time as number
    );
  }

}

/**
 * Maket data 取得時のフェッチエラー、あるいは、レスポンスデータが想定通りでない場合に投げるエラー。
 * 本クラスインスタンスがthrowされた場合は、エラー内容がキャッシュ対象となり、
 * キャッシュ有効期間の間は、フェッチリクエストは発行されない。
 */
export class MarketDataFetchError extends MarketDataError {
  /**
   * コンストラクタ
   * @param msg   エラー文字列
   * @param code  銘柄コード
   * @param time  UTC時刻。デフォルトは、現在時刻。
   */
  constructor(msg: string, code: string|string[], time = Date.now()) {
    super(msg, code, time);
  }
}

