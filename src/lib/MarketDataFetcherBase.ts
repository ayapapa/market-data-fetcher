import { Contracts, ENSURE, REQUIRE, VERIFY_DEBUG } from './Contract.ts';
import { type Config, type InternalOptions, type MarketType, type Options as UserOptions } from './Types.ts';
import { DefaultLogger } from './DefaultLogger.ts';
import { FileCache } from '@ayapapa-npm/file-cache-js';
import { FileLock, type FileLockConfig } from '@ayapapa-npm/file-lock-js';
import { MarketPrice } from './MarketPrice.ts';
import { InvalidParameter, MarketDataError, MarketDataFetchError } from './Errors.ts';
import { type FetchRequest, type FetchResponse } from './Types.ts';
import { type MarketDataFetcherInterface } from './MarketDataFetcherInterface.ts';
import { sleepAsync } from './Util.ts';

/**
 * 市場情報取得基本クラス。
 * 情報のキャッシュと排他制御を行う。
 */
export abstract class MarketDataFetcherBase <O extends UserOptions = UserOptions> implements MarketDataFetcherInterface {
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

  /** 市場種別 */
  public get marketType(): MarketType { return this.#marketType; };

  /** 現在の設定 */
  #config: Required<Config>;
  /** 連続フェッチ抑制のためのディレイ用キー */
  readonly #delayKey = 'MarketDateFetcher_delay';
  /** ファイルキャッシュ */
  readonly #cache: FileCache;
  /** ファイルロック用キー */
  readonly #lockKey: string;
  /** 市場種別 */
  readonly #marketType: MarketType;

  /**
   * コンストラクタ
   */
  protected constructor(config: Config & { marketType: MarketType }) {
    this.#marketType = config.marketType;
    this.#config = {...MarketDataFetcherBase.#defaultConfig, ...config};
    this.#cache = new FileCache({ ttlMs: this.#config.cacheExpiration }); 
    /*this.#config.contentsFetcherFn = this.#config.contentsFetcherFn ?? 
      (requests => this.#fetchContents(requests));
    */
    this.#lockKey = "MarketDataFetcherBase_lockKey";
    FileLock.setConfig( { logger: this.#config.logger, _debug: this.#config._debug/*裏オプション*/ } as FileLockConfig );
    Contracts.setConfig( { logger: this.#config.logger, debug: this.#config._debug })
  }

  /**
   * Get price information.
   * @param code    A ticker symbol, or an array of ticker symbols. 
   * @param options Options
   */
  public async getPrice(code: string | string[], options: O = {} as O): Promise<(MarketPrice | MarketDataError | (MarketPrice | MarketDataError)[])> {
    return this.#getData(code, { ...options, dataType: 'price' });
  }

  /**
   * @internal
   * @abstract
   * レスポンスを解析し価格データを生成する。
   * ※1レスポンスで1データを生成する
   */
  protected abstract _buildPrice(_response: FetchResponse, _options: O): Promise<MarketPrice | MarketDataError | [MarketPrice | MarketDataError, boolean]>;

  /**
   * レスポンスを解析しローソク足データを生成する。
   * ※1レスポンスで1データを生成する
   */
  //protected abstract _buildCandle(_response: FetchResponse, _options: InternalOptions<O>): Promise<[Candlestick | MarketDataError, boolean]>;

  /**
   * 一つのコードに対する価格情報取得リクエストを生成する
   */
  protected abstract _buildPriceRequest(code: string, _options: O): FetchRequest | null;

  /**
   * @internal
   * @abstract
   * 銘柄コードが正しいか否かをチェックする。不正の場合は、エラーを投げる
   */
  protected abstract _isValidCode(_code: string): boolean;

  /**
   * @internal
   * キャッシュ情報を設定（更新）する
   */
  protected async _getCache(key: string): Promise<Record<string, unknown> | undefined> {
    return (await this.#cache.get(key)) as Record<string, unknown> | undefined
  }

  /**
   * レスポンス解析。
   * 1レスポンス1銘柄に対応した関数。1レスポンスで複数銘柄に対応するには、本クラスをオーバーライドして実装する。
   */
  protected async _parseResponse(response: FetchResponse, options: InternalOptions<O>): Promise<[MarketPrice | MarketDataError, boolean]> {
    try {
      return response.error ?
          [new MarketDataError(response.errorMsg + response.bodyText, response.code), false] :
          await this.#buildData(response, options); 
    }
    catch (err) {
      this.#config.logger.trace(err);
      if (err instanceof MarketDataFetchError) {
        return [new MarketDataError(err.message, response.code), false];
      }
      throw err;
    }
  }

  /**
   * @internal
   * キャッシュ情報を設定（更新）する
   */
  protected async _setCache(key: string, data: unknown, options: O): Promise<void> {
    if (!this.#config.cache) return;
    const ttlMs = options.cacheExpiration ?? this.#config.cacheExpiration;
    if (ttlMs <= 0) return;
    await this.#cache.set(key, data, { ttlMs });
  }

  /**
   * @internal
   * レスポンスを解析しデータを生成する。
   * ※1レスポンスで1データを生成する
   */
  async #buildData(response: FetchResponse, options: InternalOptions<O>): Promise<[MarketPrice | MarketDataError, boolean]> {
    /* キャンドルデータも扱うようになったら復活
    const build = {
      candle: () => this._buildCandle(response, options),
      price:  () => this._buildPrice(response, options)
    };
    return build[options.target]();
    */
   const data = await this._buildPrice(response, options);
   return Array.isArray(data) ? data : [data, false];
  } 

  /**
   * @internal
   * リクエスト配列およびキャッシュ済みデータ配列を生成・取得する
   * @param codes         銘柄コード配列
   * @param config        コンストラクタ―、getXXX関数から引き継いだ設定。
   */
  async #buildRequestsAndGetCache(codes: string[], options: InternalOptions<O>): Promise<[FetchRequest[], (MarketPrice|MarketDataError)[]]> {
    const cachedDataArray = [];
    // キャッシュ無効データに対するリクエストを生成する
    const requests = [];
    const dataClass = MarketPrice;
    const errorClass = MarketDataError;
    // データ取得
    for (let code of codes) {
      code = code.trim().toUpperCase();
      const request = this.#validateCodeAndBuildRequest(code, options, cachedDataArray);
      if (request) {
        const cached = (await this.#cache.get(request.key)) as Record<string, unknown> | undefined;
        // キャッシュが無効ならリクエストに追加
        if (!cached || options.refreshCache) {
          // ミュートエラーおよびヘッダを設定
          //request.muteHttpExceptions = options.muteFetchExceptions;
          /*
          request.headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            ...request.headers
          };
          */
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
   * 銘柄コードまたは銘柄コード配列の情報をフェッチし、対応するデータの配列を生成する。
   */
  async #getData(code: string | string[], options: InternalOptions<O>)
    : Promise<MarketPrice | MarketDataError |(MarketPrice | MarketDataError)[]> {
    const codes = Array.isArray(code) ? code : [code];
    const data  = this.#config.fetchMode === 'sequential' 
      ? await this.#getDataSequential(codes, options) 
      : await this.#getDataParallel(codes, options);
    return Array.isArray(code) ? data : data[0];
  }

  /**
   * 複数銘柄コートから複数のデータを非同期に生成する。
   * この処理は、キャッシュの整合性を保つ、かつ、サーバーアクセス混雑回避の目的のため、
   * 意図的に排他制御をおこなわない場合(lockTimeoutInSec < 0)を除き、排他制御プロバイダ(XXXXLockProvider)のwithLockでロックして実行する。
   */
  async #getDataParallel(codes: string[], options: InternalOptions<O>): Promise<(MarketPrice | MarketDataError)[]> {
    // 事前条件チェック
    REQUIRE(codes && Array.isArray(codes) && codes.length > 0 && codes.every(c => typeof c === "string"), 
      "Invalid parameter.", InvalidParameter, { name: '`code` or `codes`' }, { ecode: 'ERR_INVALID_ARG_TYPE'});
    const lockTimeout = options.lockTimeout ?? this.#config.lockTimeout;
    const lockTtl = options.lockTtl ?? this.#config.lockTtl;
    const getData = async () => {
      // 指定遅延時間分の待機
      await this.#waitDelay();
      let responses;
      try {
        // リクエスト生成およびキャッシュ済データ取得
        const [requests, dataArray] = await this.#buildRequestsAndGetCache(codes, options);
        this.#config.logger.trace(requests, dataArray);
        // リクエストが1個以上あればフェッチし、レスポンスを解析してデータを生成する
        if (requests.length > 0) {
          try {
            responses = await this.#fetchContents(requests);
            this.#config.logger.trace(responses);
            for (let i = 0; i < responses.length; i++) {
              const [data, isCached] = await this._parseResponse(responses[i], options);
              this.#config.logger.trace(data);
              dataArray.push(data);
              if (!isCached)
                await this._setCache(responses[i].key, data, options);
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
          VERIFY_DEBUG(!!found, 
            "No response found for the requested ticker symbol. This may indicate an issue.", 
            MarketDataError, [code, Date.now()]);
          ret.push(found!);
        });

        this.#config.logger.trace(ret);
        ENSURE(ret.length > 0, `Failed to fetch data.`, MarketDataError, [codes, Date.now()], { results: ret });
        return ret;
      }
      finally {
        // フェッチ実行済みならば、delayキャッシュ更新
        if (responses !== undefined) {
          await this.#updateDelay();
        }
      }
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
  async #getDataSequential(codes: string[], options: InternalOptions<O>): Promise<(MarketPrice | MarketDataError)[]> {
    const prices = [];
    for (const code of codes) {
      prices.push((await this.#getDataParallel([code], options))[0]);
    }
    return prices;
  }

  async #updateDelay(): Promise<void> {
    await this.#cache.set(this.#delayKey, Date.now(), { ttlMs: 0 });
  }

  /**
   * 一つのコードが正しければリクエストを生成。さもなくばデータ配列にえらー情報を追加
   */
  #validateCodeAndBuildRequest(code: string, options: InternalOptions<O>, dataArray: unknown[]) {
    if (this._isValidCode(code)) {
      return this._buildPriceRequest(code, options);
    }
    // ★★★
    // コード不正はキャッシュ対象外
    // したがって、ここでエラーデータを返すことで、クライアントにエラーをh知らせる。
    // ただし、エラースローの有効無効フラグを導入したのなら、ここでは、投げるよ！！
    dataArray.push(new MarketDataError(`Invalid ticker symbol.`, code));
    return null;
  }

  /**
   * @internal
   * 指定遅延時間を待つ
   */
  async #waitDelay() {
    const lastTime = await this.#cache.get(this.#delayKey) as number;
    if (lastTime != null) {
      const waitTime = lastTime + this.#config.fetchInterval - Date.now();
      (waitTime > 0) && await sleepAsync(waitTime);
    }
  }
  
}


