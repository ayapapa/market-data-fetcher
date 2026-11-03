import { ENSURE, REQUIRE_DEBUG } from './Contract.ts';
import { type Config, type Options } from './Types.ts';
import { DefaultLogger } from './Logger.ts';
import { FileCache } from '@ayapapa-npm/file-cache-js';
import { FileLock } from '@ayapapa-npm/file-lock-js';
import { MarketPrice } from './MarketPrice.ts';
import { MarketDataError } from './Errors.ts';
import { type FetchRequest, type FetchResponse } from './Types.ts';

/**
 * 市場情報取得基本クラス。
 * 情報のキャッシュと排他制御を行う。
 */
export abstract class MarketDataFetcher {
  /**
   * @internal
   * デフォルト設定
   */
  static readonly #defaultConfig: Required<Config> = {
    cache: true,                      // キャッシュ有効
    cacheExpiration: 10 * 60 * 1000,  // キャッシュ有効期間、10分
    fetchMode: "parallel",            // フェッチモード、並列
    fetchInterval: 500,               // フェッチ間隔、500ミリ秒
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
  /** 連続フェッチ抑制のためのディレイ用タイマー */
  #delayTimer: Promise<void> = Promise.resolve(undefined);

  /**
   * コンストラクタ
   */
  protected constructor(config: Config = {}) {
    this.#config = {...MarketDataFetcher.#defaultConfig, ...config};
    this.#cache = new FileCache(); 
    /*this.#config.contentsFetcherFn = this.#config.contentsFetcherFn ?? 
      (requests => this.#fetchContents(requests));
    */
    this.#lockKey = "MarketDataFetcher_lockKey";
    FileLock.setConfig( { logger: this.#config.logger } );
  }

  /**
   * @internal
   * @abstract
   * レスポンスを解析し価格データを生成する。
   * ※1レスポンスで1データを生成する
   */
  protected abstract _buildPrice(_response: FetchResponse, _options: Options): Promise<readonly [MarketPrice | MarketDataError, boolean]>;

  /**
   * レスポンスを解析しローソク足データを生成する。
   * ※1レスポンスで1データを生成する
   * @param {FetchResponse}       response 
   * @param {Object.<string, *>}  config 
   * @return  {MarketPrice|Candlestick|MarketDataError}
   */
  /*
  protected abstract _buildCandle(_response: FetchResponse, _options: Options): Promise<readonly [MarketPrice | MarketDataError, boolean]>;
  */

  /**
   * 一つのコードに対するリクエストを生成する
   * @param {scting|number}       code    銘柄コード
   * @param {Object.<string, *>}  options  設定（コンストラクタおよび_getData()に渡された設定をすべて含む）
   */
  protected abstract _buildRequest(code: string, _options: Options): FetchRequest | null;

  /**
   * @internal
   * @abstract
   * 銘柄コードが正しいか否かをチェックする。不正の場合は、エラーを投げる
   */
  protected abstract _isValidCode(_code: string | number): boolean;

  /**
   * @internal
   * レスポンスを解析しデータを生成する。
   * ※1レスポンスで1データを生成する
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
   * 銘柄コードまたは銘柄コード配列の情報をフェッチし、対応するデータの配列を生成する。
   */
  protected async _getData(code: string|number|(string|number)[], options: Options = {})
    : Promise<MarketPrice | MarketDataError |(MarketPrice | MarketDataError)[]> {
    const codes = Array.isArray(code) ? code : [code];
    const data  = this.#config.fetchMode === 'sequential' 
      ? await this.#getDataSequential(codes, options) 
      : await this.#getDataParallel(codes, options);
    return Array.isArray(code) ? data : data[0];
  }

  /**
   * @internal
   * キャッシュ情報を設定（更新）する
   */
  protected async _setCache(key: string, data: unknown, option: Options): Promise<void> {
    if (!this.#config.cache) return;
    const ttlMs = option.cacheExpiration ?? this.#config.cacheExpiration;
    if (ttlMs <= 0) return;
    await this.#cache.set(key, data, { ttlMs });
  }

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
      const request = this.#validateCodeAndBuildRequest(String(code), options, cachedDataArray);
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

  /** 遅延タイマー作成 */
  #createDelayTimer(): Promise<void> {
    return new Promise(resolve => {
      const jitter = 0.2;
      setTimeout(() => {
        resolve(undefined);
      }, Math.round(this.#config.fetchInterval * (1 - jitter +  Math.random() * (0.2 * 2))));
    });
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
  async #fetchContents(requests: FetchRequest[]) {
    return await this.#fetchAll(requests);
  }

  /**
   * 複数銘柄コートから複数のデータを非同期に生成する。
   * この処理は、キャッシュの整合性を保つ、かつ、サーバーアクセス混雑回避の目的のため、
   * 意図的に排他制御をおこなわない場合(lockTimeoutInSec < 0)を除き、排他制御プロバイダ(XXXXLockProvider)のwithLockでロックして実行する。
   */
  async #getDataParallel(codes: (string | number)[], options: Options): Promise<(MarketPrice | MarketDataError)[]> {
    // 事前条件チェック
    REQUIRE_DEBUG(codes && Array.isArray(codes) && codes.length > 0, "引数不正。バグの可能性");
    const cacheExpiration = options.cacheExpiration ?? this.#config.cacheExpiration;
    const lockTimeout = options.lockTimeout ?? this.#config.lockTimeout;
    const lockTtl = options.lockTtl ?? this.#config.lockTtl;
    const getData = async () => {
      await this.#delayTimer;
      // リクエスト生成およびキャッシュ済データ取得
      const [requests, dataArray] = await this.#buildRequestsAndGetCache(codes, options);
      this.#config.logger.trace(requests, dataArray);
      // リクエストが1個以上あればフェッチし、レスポンスを解析してデータを生成する
      if (requests.length > 0) {
        try {
          const responses = await this.#fetchContents(requests);
          this.#config.logger.trace(responses);
          for (let i = 0; i < responses.length; i++) {
            const [data, isCached] = await this._parseResponse(responses[i], options);
            this.#config.logger.trace(data);
            dataArray.push(data);
            if (!isCached)
              await this._setCache(responses[i].key, data, {cacheExpiration});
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

      // 連続フェッチを緩和するため、若干(0.2~0.5秒程度)スリープするためのタイマーを作成する
      this.#delayTimer = this.#createDelayTimer();

      this.#config.logger.trace(ret);
      ENSURE(ret.length > 0, `データ取得失敗。codes =${codes}, results =${ret}`, MarketDataError);
      return ret;
    };

    const ret = this.#config.lock 
      ? await FileLock.withLock(this.#lockKey, getData, { timeoutMs: lockTimeout, ttlMs: lockTtl }) 
      : await getData();

    return ret;
  }

  /**
   * 複数銘柄コードから複数のデータをシリアル（直列）に生成する。
   * この処理は、キャッシュの整合性を保つ、かつ、サーバーアクセス混雑回避の目的のため、
   * 意図的に排他制御をおこなわない場合(lockTimeoutInSec < 0)を除き、排他制御プロバイダ(XXXXLockProvider)のwithLockでロックして実行する。
   */
  async #getDataSequential(codes: (string | number)[], options: Options): Promise<(MarketPrice | MarketDataError)[]> {
    const prices = [];
    for (const code of codes) {
      prices.push((await this.#getDataParallel([code], options))[0]);
    }
    return prices;
  }

  /**
   * 一つのコードが正しければリクエストを生成。さもなくばデータ配列にえらー情報を追加
   */
  #validateCodeAndBuildRequest(code: string, options: Options, dataArray: unknown[]) {
    if (this._isValidCode(code)) {
      return this._buildRequest(code, options);
    }
    dataArray.push(new MarketDataError(`銘柄コード不正 code =${code}`, code));
    return null;
  }
}


