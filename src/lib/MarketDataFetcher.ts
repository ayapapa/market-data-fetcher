import { ENSURE, REQUIRE, REQUIRE_DEBUG } from './Contract.ts';
import { type Config } from './Config.ts';
import { DefaultLogger } from './Logger.ts';
import { type Options } from './Options.ts';
import { FileCache } from '@ayapapa-npm/file-cache-js';
import { FileLock } from '@ayapapa-npm/file-lock-js';
import { MarketPrice } from './MarketPrice.ts';
import { MarketDataError } from './Errors.ts';
import { sleepAsync } from './Util.ts';
import { type FetchRequest, type FetchResponse } from './Types.ts';

/**
 * 市場情報取得基本クラス。
 * 情報のキャッシュと排他制御を行う。
 */
export class MarketDataFetcher {
  /**
   * @internal
   * デフォルト設定
   */
  static readonly #defaultConfig: Required<Config> = {
    cache: true,                      // キャッシュ有効
    cacheExpiration: 10 * 60 * 1000,  // キャッシュ有効期間、10分
    lock: true,                       // 排他制御有効
    lockTimeout: 10000,               // 排他制御待ち時間、10秒
    lockTtl: 10000,                   // 排他制御時間制限、10秒
    logger: DefaultLogger,            // デフォルトロガー
    _debug: false,                    // デバッグモード無効
  };

  /** ファイルキャッシュ */
  #cache: FileCache;
  /** 現在の設定 */
  #config: Required<Config>;
  /** ファイルロック用キー */
  #lockKey: string;

  /**
   * コンストラクタ
   */
  constructor(config: Config = {}) {
    this.#config = {...MarketDataFetcher.#defaultConfig, ...config};
    this.#cache = new FileCache(); 
    /*this.#config.contentsFetcherFn = this.#config.contentsFetcherFn ?? 
      (requests => this._fetchContents(requests));
    */
    this.#lockKey = "MarketDataFetcher_lockKey";
    FileLock.setConfig( { logger: this.#config.logger } );
  }

  /**
   * @internal
   * @abstract
   * 銘柄コードが正しいか否かをチェックする。不正の場合は、エラーを投げる
   * @param {string | number} code  銘柄コード
   * @return {boolean}
   */
  _isValidCode(_code: string | number): boolean {
    REQUIRE(false, "本メソッドは継承クラスで実装しなければならない");
    return false;
  }

  /**
   * 銘柄コードまたは銘柄コード配列の情報をフェッチし、対応するデータの配列を生成する。
   * @param {string|number|(string|number)[]} code     銘柄コードまたはその配列
   * @param {Object.<string, *>}  config    指定可能なものは、
   * - target: string型。"price"または"cnadle"
   * - qParams: Object.<string, *>型。フェッチURLのクエリーパラメータなど。
   * - options : Object型。指定可能なものは、
   *  - - refreshCache: boolean型。キャッシュ更新フラグ。省略時はfalse。true指定時はキャッシュされた株価情報を無効化する。
   *  - - cacheExpirationTimeInSec: number型。キャッシュ有効期間[秒] 。デフォルトは300。0以下ならキャッシュしない。
   *  - - lockTimeoutInSec: number型。排他制御タイムアウト時間[秒]。排他制御不要時は0未満を指定。
   *       デフォルトは、スプレッドシートからコールされたときのGAS実行時間制限の最短値(30)-5とする。
   * @return {Promise<(MarketPrice|Candlestick|MarketDataError|(MarketPrice|Candlestick|MarketDataError)[])>}
   */
  async _getData(code: string|number|(string|number)[], options: Options = {}) {
    const codes = Array.isArray(code) ? code : [code];
    const data  = options.fetchMode === 'sequential' 
      ? await this._getDataSequential(codes, options) 
      : await this._getDataParallel(codes, options);
    return Array.isArray(code) ? data : data[0];
  }

  /**
   * 複数銘柄コードから複数のデータをシリアル（直列）に生成する。
   * この処理は、キャッシュの整合性を保つ、かつ、サーバーアクセス混雑回避の目的のため、
   * 意図的に排他制御をおこなわない場合(lockTimeoutInSec < 0)を除き、排他制御プロバイダ(XXXXLockProvider)のwithLockでロックして実行する。
   * 
   * 【注意事項】
   * - GAS環境にて、ScriptLockStrategyを利用する場合、このロックはScriptLockを利用しているため、
   *   別プロジェクト・ロック無し・ScriptLockを使わない等のコードからの同キャッシュへのアクセスがあるケースでは、キャッシュの整合性の保証は出来ない。
   * 
   * @param {(string | number)[]} codes         銘柄コード配列
   * @param {Object.<string, *>}  config        指定可能なものは、★見直し★
   * - refreshCache: boolean型。キャッシュ更新フラグ。省略時はfalse。true指定時はキャッシュされた株価情報を無効化する。
   * - cacheExpirationTimeInSec: number型。キャッシュ有効期間[秒] 。デフォルトは300。0以下ならキャッシュしない。
   * - lockTimeoutInSec: number型。排他制御タイムアウト時間[秒]。排他制御不要時は0未満を指定。
   *   デフォルトは、スプレッドシートからコールされたときのGAS実行時間制限の最短値(30)-5とする。
   * @return {Promise<(MarketPrice|Candlestick|MarketDataError)[]>}
   */
  async _getDataSequential(codes: (string | number)[], options: Options) {
    const prices = [];
    for (const code of codes) {
      prices.push((await this._getDataParallel([code], options))[0]);
    }
    return prices;
  }

  /**
   * 複数銘柄コートから複数のデータを非同期に生成する。
   * この処理は、キャッシュの整合性を保つ、かつ、サーバーアクセス混雑回避の目的のため、
   * 意図的に排他制御をおこなわない場合(lockTimeoutInSec < 0)を除き、排他制御プロバイダ(XXXXLockProvider)のwithLockでロックして実行する。
   * 
   * 【注意事項】
   * - GAS環境にて、ScriptLockStrategyを利用する場合、このロックはScriptLockを利用しているため、
   *   別プロジェクト・ロック無し・ScriptLockを使わない等のコードからの同キャッシュへのアクセスがあるケースでは、キャッシュの整合性の保証は出来ない。
   * 
   * @param {(string | number)[]} codes         銘柄コード配列
   * @param {Object.<string, *>}  config        指定可能なものは、★見直し★
   * - refreshCache: boolean型。キャッシュ更新フラグ。省略時はfalse。true指定時はキャッシュされた株価情報を無効化する。
   * - cacheExpirationTimeInSec: number型。キャッシュ有効期間[秒] 。デフォルトは300。0以下ならキャッシュしない。
   * - lockTimeoutInSec: number型。排他制御タイムアウト時間[秒]。排他制御不要時は0未満を指定。
   *   デフォルトは、スプレッドシートからコールされたときのGAS実行時間制限の最短値(30)-5とする。
   * @return {Promise<(MarketPrice|Candlestick|MarketDataError)[]>}
   */
  async _getDataParallel(codes: (string | number)[], options: Options) {
    // 事前条件チェック
    REQUIRE_DEBUG(codes && Array.isArray(codes) && codes.length > 0, "引数不正。バグの可能性");
    const cacheExpiration = options.cacheExpiration ?? this.#config.cacheExpiration;
    const lockTimeout = options.lockTimeout ?? this.#config.lockTimeout;
    const lockTtl = options.lockTtl ?? this.#config.lockTtl;
    const getData = async () => {
      // リクエスト生成およびキャッシュ済データ取得
      const [requests, dataArray] = await this.#buildRequestsAndGetCache(codes, options);
      this.#config.logger.trace(requests, dataArray);
      // リクエストが1個以上あればフェッチし、レスポンスを解析してデータを生成する
      if (requests.length > 0) {
        try {
          const responses = await this._fetchContents(requests);
          this.#config.logger.trace(responses);
          for (let i = 0; i < responses.length; i++) {
            const [data, isCached] = await this._parseResponse(responses[i], options);
            this.#config.logger.trace(data);
            Array.isArray(data) ? dataArray.push(...data) : dataArray.push(data);
            if (!isCached)
              await this._setCache(requests[i].key, data, {cacheExpiration});
          }
        }
        catch (err) {
          this.#config.logger.debug(err);
          throw err;
        }
      }
      // コードとデータの対応付け
      const ret = [] as (MarketPrice|MarketDataError)[];
      codes.forEach(code => {
        const found = dataArray.find(data => String(data.code).toUpperCase() === String(code).toUpperCase());
        if (found) ret.push(found);
        else       ret.push(new MarketDataError(`銘柄コード不正 code =${code}`, String(code)));
      });
      this.#config.logger.trace(ret);
      ENSURE(ret.length > 0, `データ取得失敗。codes =${codes}, results =${ret}`, MarketDataError);
      return ret;
    };

    const ret = this.#config.lock 
      ? await FileLock.withLock(this.#lockKey, getData, { timeoutMs: lockTimeout, ttlMs: lockTtl }) 
      : await getData();
    // 連続フェッチを緩和するため、若干(0.2~0.5秒程度)スリープ
    await sleepAsync(200 +  Math.round(Math.random() * 300));

    return ret;
  }

  /**
   * レスポンス解析。
   * 1レスポンス1銘柄に対応した関数。1レスポンスで複数銘柄に対応するには、本クラスをオーバーライドして実装する。
   */
  protected async _parseResponse(response: FetchResponse, options: Options): Promise<readonly [MarketPrice | MarketDataError, boolean]> {
    try {
      return response.error ?
          [new MarketDataError(response.errorMsg + response.bodyText, response.code, response.time), false] as const :
          await this._buildData(response, options); 
    }
    catch (err) {
      this.#config.logger.trace(err);
      const message = err instanceof Error ? err.message : String(err);
      return [new MarketDataError(message, response.code, response.time), false] as const;
    }
  }

  /**
   * @internal
   * レスポンスを解析しデータを生成する。
   * ※1レスポンスで1データを生成する
   * @param response 
   * @param options 
   */
  protected async _buildData(response: FetchResponse, options: Options) {
    /* キャンドルデータも扱うようになったら復活
    const build = {
      candle: () => this._buildCandle(response, options),
      price:  () => this._buildPrice(response, options)
    };
    return build[options.target]();
    */
   return this._buildPrice(response, options);
  } 

  /**
   * @internal
   * @abstract
   * レスポンスを解析し価格データを生成する。
   * ※1レスポンスで1データを生成する
   * @param {FetchResponse}       response 
   * @param {Object.<string, *>}  config 
   * @return  {MarketPrice|Candlestick|MarketDataError}
   */
  protected async _buildPrice(_response: FetchResponse, _options: Options) {
    REQUIRE(false, "本メソッドは継承クラスで実装しなければならない");
    return [new MarketDataError("本メソッドは継承クラスで実装しなければならない", "UNKNOWN"), false] as const;
  }

  /**
   * レスポンスを解析しローソク足データを生成する。
   * ※1レスポンスで1データを生成する
   * @param {FetchResponse}       response 
   * @param {Object.<string, *>}  config 
   * @return  {MarketPrice|Candlestick|MarketDataError}
   */
  /*
  async _buildCandle() {
    REQUIRE(false, "本メソッドは継承クラスで実装しなければならない");
  }
  */

  /**
   * リクエスト配列およびキャッシュ済みデータ配列を生成・取得する
   * @param {(string | number)[]} codes         銘柄コード配列
   * @param {Object.<string, *>}  config        コンストラクタ―、getXXX関数から引き継いだ設定。
   * @returns {[FetchRequest[], any[]]} 
   *    フェッチリクエスト配列、キャッシュ済みデータ配列の順に格納されている長さ2の配列
   */
  async #buildRequestsAndGetCache(codes: (string | number)[], options: Options): Promise<[FetchRequest[], (MarketPrice|MarketDataError)[]]> {
    REQUIRE_DEBUG(Array.isArray(codes), "銘柄コード不正。不具合の可能性");
    //REQUIRE_DEBUG(options.#cache instanceof CacheManager, "キャッシュサービス不正。不具合の可能性");
    const cachedDataArray = [];
    // キャッシュ無効データに対するリクエストを生成する
    const requests = [];
    const dataClass = MarketPrice;
    const errorClass = MarketDataError;
    // データ取得
    for (const code of codes) {
      const request = this._validateCodeAndBuildRequest(String(code), options, cachedDataArray);
      if (request) {
        const cached = (await this.#cache.get(request.key)) as Record<string, unknown> | undefined;
        // キャッシュが無効ならリクエストに追加
        if (!cached || options.refreshCache) {
          // ミュートエラーおよびヘッダを設定
          //request.muteHttpExceptions = options.muteFetchExceptions;
          request.headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            ...request.headers
          };
          this.#config.logger.trace(request);
          requests.push(request);
        }
        // 有効なキャッシュは、cachedDataArrayに追加する
        else {
          this.#config.logger.trace(cached);
          cachedDataArray.push(cached.error ? errorClass.fromObject(cached) : dataClass.fromObject(cached));
        }
      }
    }
    return [requests, cachedDataArray];
  }

  /**
   * 一つのコードが正しければリクエストを生成。さもなくばデータ配列にえらー情報を追加
   */
  _validateCodeAndBuildRequest(code: string, options: Options, dataArray: unknown[]) {
    if (this._isValidCode(code)) {
      return this._buildRequest(code, options);
    }
    dataArray.push(new MarketDataError(`銘柄コード不正 code =${code}`, code));
    return null;
  }

  /**
   * 一つのコードに対するリクエストを生成する
   * @param {scting|number}       code    銘柄コード
   * @param {Object.<string, *>}  options  設定（コンストラクタおよび_getData()に渡された設定をすべて含む）
   */
  _buildRequest(code: string, _options: Options): FetchRequest | null {
    throw new MarketDataError("本メソッドは継承クラスで実装しなければならない", code);
    return null;
  }

  /**
   * @internal
   * リクエスト配列のすべてのリクエストに対するサーバーレスポンスを取得し、その内容を（FetchResponse配列として）返す。
   * @param requests 
   * @returns 
   */
  async #fetchAll(requests: FetchRequest[]): Promise<FetchResponse[]> {
    const responses = await Promise.all(
      requests.map(async (request) => {
        const startedAt = Date.now();
        try {
          const response = await fetch(request.url, {
            headers: {
              "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
              ...request.headers
            },
            redirect: 'follow'
          } as RequestInit);
          const bodyText = await response.text();
          return{
            status: response.status,
            statusText: response.statusText,
            bodyText,
            code: request.code,
            key: request.key,
            time: Date.now() - startedAt,
            error: !response.ok,
            errorMsg: response.ok ? undefined : `HTTP ${response.status} ${response.statusText}`
          } as  FetchResponse;
        }
        catch (err) {
          return {
            status: 0,
            statusText: '',
            bodyText: '',
            code: request.code,
            key: request.key,
            time: Date.now() - startedAt,
            error: true,
            errorMsg: err instanceof Error ? err.message : String(err)
          } as FetchResponse;
        }
      })
    );
    return responses;
  }

  /**
   * サーバーレスポンスを取得し、その内容（FetchResponse）の配列を返す。
   * @param {FetchRequest[]}  requests  fetchAllに渡すリクエスト（URL格納済み）
   * @return  {FetchResponse[]}
   */
  async _fetchContents(requests: FetchRequest[]) {
    return await this.#fetchAll(requests);
  }

  /**
   * @internal
   * キャッシュ情報を設定（更新）する
   */
  protected async _setCache(key: string, data: unknown, option: Options) {
    if (!this.#config.cache) return;
    const ttlMs = option.cacheExpiration ?? this.#config.cacheExpiration;
    if (ttlMs <= 0) return;
    return await this.#cache.set(key, data, { ttlMs });
  }
}


