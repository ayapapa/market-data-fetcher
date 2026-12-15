import { Contracts, ENSURE, REQUIRE, VERIFY_DEBUG } from './Contract.ts';
import { type Config, type InternalOptions, type MarketType, type Options as UserOptions } from './Types.ts';
import { DefaultLogger } from './DefaultLogger.ts';
import { FileCache } from '@ayapapa-npm/file-cache-js';
import { FileLock, type FileLockConfig } from '@ayapapa-npm/file-lock-js';
import { MarketPrice } from './MarketPrice.ts';
import { InvalidArgument, MarketDataError, MarketDataFetchError } from './Errors.ts';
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
   * @param ticker    A ticker symbol, or an array of ticker symbols. 
   * @param options Options
   */
  public async getPrice(ticker: string | string[], options: O = {} as O): Promise<(MarketPrice | MarketDataError | (MarketPrice | MarketDataError)[])> {
    return this.#getData(ticker, { ...options, dataType: 'price' });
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
  protected abstract _buildPriceRequest(ticker: string, _options: O): FetchRequest | null;

  /**
   * @internal
   * @abstract
   * 銘柄コードが正しいか否かをチェックする。不正の場合は、エラーを投げる
   */
  protected abstract _isValidTicker(_ticker: string): boolean;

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
          //[new MarketDataError(response.errorMsg + response.bodyText, { ticker: 'ERR_DATA_FETCH', ticker: response.ticker }), false] :
          [new MarketDataFetchError(response.errorMsg + response.bodyText, { 
            status: response.status, 
            statusText: response.statusText,
            ticker: response.ticker 
          }), false] :
          await this.#buildData(response, options); 
    }
    catch (err) {
      this.#config.logger.trace(err);
      if (err instanceof MarketDataFetchError) {
        return [err/*new MarketDataError(err.message, { ticker: response.ticker })*/, false];
      }
      throw err;
    }
  }

  /**
   * @internal
   * Set (or update) cache information.
   */
  protected async _setCache(key: string, data: unknown, options: O): Promise<void> {
    if (!this.#config.cache) return;
    const ttlMs = options.cacheExpiration ?? this.#config.cacheExpiration;
    if (ttlMs <= 0) return;
    await this.#cache.set(key, data, { ttlMs });
  }

  /**
   * @internal
   * Analyze the response and generate data. 
   * Generates one data item per response.
   */
  async #buildData(response: FetchResponse, options: InternalOptions<O>): Promise<[MarketPrice | MarketDataError, boolean]> {
    /* It will make a comeback once it starts handling candle data as well.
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
   * Generate and retrieve request arrays and cached data arrays.
   * @param tickers - Ticker symbol array.
   * @param options - Options.
   */
  async #buildRequestsAndGetCache(tickers: string[], options: InternalOptions<O>): Promise<[FetchRequest[], (MarketPrice|MarketDataError)[]]> {
    const cachedDataArray = [];
    const requests = [];
    const dataClass = MarketPrice;
    const errorClass = MarketDataError;

    // Fetch data
    for (let ticker of tickers) {
      ticker = ticker.trim().toUpperCase();
      const request = this.#validateTickerAndBuildRequest(ticker, options, cachedDataArray);
      if (request) {
        const cached = (await this.#cache.get(request.key)) as Record<string, unknown> | undefined;
        // Add to the request if the cache is invalid
        if (!cached || options.refreshCache) {
          this.#config.logger.trace(request);
          requests.push(request);
        }
        // Add valid cache to cachedDataArray.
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
   * Retrieves the server responses for all requests in the request array and returns their contents (as an array of FetchResponse objects).
   * @param requests - Request array.
   * @returns Array of fetch results.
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
          return {
            status: response.status,
            statusText: response.statusText,
            bodyText,
            ticker: request.ticker,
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
            ticker: request.ticker,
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
   * @internal
   * Retrieves the server response and returns an array of its contents (FetchResponse).
   * @param requests  Request array.
   * @returns An array of responses corresponding to the requests. 
   *  The order of the responses matches the order of the requests.
   */
  async #fetchContents(requests: FetchRequest[]) {
    return await this.#fetchAll(requests);
  }

  /**
   * @internal
   * Fetch information for a ticker symbol or an array of ticker symbols, and generate an array of the corresponding data.
   */
  async #getData(ticker: string | string[], options: InternalOptions<O>)
    : Promise<MarketPrice | MarketDataError |(MarketPrice | MarketDataError)[]> {
    const tickers = Array.isArray(ticker) ? ticker : [ticker];
    const data  = this.#config.fetchMode === 'sequential' 
      ? await this.#getDataSequential(tickers, options) 
      : await this.#getDataParallel(tickers, options);
    return Array.isArray(ticker) ? data : data[0];
  }

  /**
   * @internal
   * Asynchronously generate multiple data items from a multi-ticker quote.　
   * To maintain cache consistency and avoid server access congestion, 
   * this process is executed within a lock—using the `withLock` method of an exclusion control provider, 
   * unless exclusion control is intentionally disabled (i.e., when `lockTimeoutInSec < 0`).
   */
  async #getDataParallel(tickers: string[], options: InternalOptions<O>): Promise<(MarketPrice | MarketDataError)[]> {
    REQUIRE(tickers && Array.isArray(tickers) && tickers.length > 0 && tickers.every(c => typeof c === "string"), 
      "Invalid argument.", InvalidArgument, { argName: '`ticker` or `tickers`' });
    const lockTimeout = options.lockTimeout ?? this.#config.lockTimeout;
    const lockTtl = options.lockTtl ?? this.#config.lockTtl;
    const getData = async () => {

      await this.#waitDelay();

      let responses;
      try {
        const [requests, dataArray] = await this.#buildRequestsAndGetCache(tickers, options);
        this.#config.logger.trace(requests, dataArray);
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

        // Mapping of ticker symbols to data
        const ret = [] as (MarketPrice|MarketDataError)[];
        tickers.forEach(ticker => {
          const found = dataArray.find(data => String(data.ticker).toUpperCase() === String(ticker).toUpperCase());
          VERIFY_DEBUG(!!found, 
            "No response found for the requested ticker symbol. This may indicate an issue.", 
            MarketDataError, [ticker, Date.now()]);
          ret.push(found!);
        });

        this.#config.logger.trace(ret);
        ENSURE(ret.length > 0, `Failed to fetch data.`, MarketDataError, [tickers, Date.now()], { results: ret });
        return ret;
      }
      finally {
        // If the fetch has already been executed, update the delay cache.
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

  /** @internal Generate multiple sets of data sequentially from multiple ticker codes. */
  async #getDataSequential(tickers: string[], options: InternalOptions<O>): Promise<(MarketPrice | MarketDataError)[]> {
    const prices = [];
    for (const ticker of tickers) {
      prices.push((await this.#getDataParallel([ticker], options))[0]);
    }
    return prices;
  }

  /** @internal Record the current time to account for fetch latency */
  async #updateDelay(): Promise<void> {
    // Implement file caching to support multiple processes.
    await this.#cache.set(this.#delayKey, Date.now(), { ttlMs: 0 });
  }

  /** @internal Ticker symbol check and request generation. */
  #validateTickerAndBuildRequest(ticker: string, options: InternalOptions<O>, dataArray: unknown[]) {
    if (this._isValidTicker(ticker)) {
      return this._buildPriceRequest(ticker, options);
    }
    // **Note:**
    // Since invalid code is not cached, returning error data here serves to notify the client of the error. 
    // ** However, if a flag for enabling/disabling error-throwing has been introduced, consider throwing an error here instead. **
    dataArray.push(new MarketDataError(`Invalid ticker symbol.`, { ticker }));
    return null;
  }

  /** @internal Wait for the specified delay time. */
  async #waitDelay() {
    const lastTime = await this.#cache.get(this.#delayKey) as number;
    if (lastTime != null) {
      const waitTime = lastTime + this.#config.fetchInterval - Date.now();
      (waitTime > 0) && await sleepAsync(waitTime);
    }
  }
  
}
