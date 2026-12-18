import { Contracts, ENSURE, REQUIRE, VERIFY_DEBUG } from './Contract.ts';
import type { Config, InternalConfig, InternalOptions, MarketType, Options as UserOptions } from './Types.ts';
import { DefaultLogger } from './DefaultLogger.ts';
import { FileCache } from '@ayapapa-npm/file-cache-js';
import { FileLock, type FileLockConfig } from '@ayapapa-npm/file-lock-js';
import { MarketPrice } from './MarketPrice.ts';
import { InvalidArgument, MarketDataError, MarketDataFetchError } from './Errors.ts';
import { type FetchRequest, type FetchResponse } from './Types.ts';
import { type MarketDataFetcherInterface } from './MarketDataFetcherInterface.ts';
import { sleepAsync } from './Util.ts';

/**
 * Base class for retrieving market information.
 * Handles information caching and mutual exclusion.
 */
export abstract class MarketDataFetcherBase <O extends UserOptions = UserOptions> implements MarketDataFetcherInterface {
  /** @internal Default configuration. */
  static readonly #defaultConfig: Required<Config> = {
    cache: true,                      // Cache enabled
    cacheTtl: 10 * 60 * 1000,         // Cache expiration period: 10 minutes
    fetchMode: "parallel",            // Fetch mode: parallel
    fetchInterval: 500,               // Fetch interval: 500 milliseconds
    lock: true,                       // Exclusive control enabled
    lockTimeout: 10000,               // Exclusive control wait timeout: 10 seconds
    lockTtl: 10000,                   // Exclusive control TTL (time-to-live): 10 seconds
    logger: DefaultLogger,            // Default logger
    _debug: false,                    // Debug mode disabled
  };

  /** 
   * Get market type 
   * @returns market type. 
   */
  public get marketType(): MarketType { return this.#config.marketType; };

  /** File cache */
  readonly #cache: FileCache;
  /** Current configuration */
  readonly #config: Required<InternalConfig>;
  /** Delay key for throttling consecutive fetches */
  readonly #delayKey = 'MarketDateFetcher_delay';
  /** Key for file locking */
  readonly #lockKey: string;
  /** Market type */
  //readonly #marketType: MarketType;

  /** 
   * Get configuration. 
   * @returns  Current configuration.
   */
  protected get _config(): Readonly<Required<InternalConfig>> {
    return { ...this.#config };
  }
  /** 
   * Constructor  
   * @param config Configuration.
   */
  protected constructor(config: InternalConfig) {
    //this.#marketType = config.marketType;
    this.#config = {...MarketDataFetcherBase.#defaultConfig, ...config};
    this.#cache = new FileCache({ ttlMs: this.#config.cacheTtl }); 
    this.#lockKey = "MarketDataFetcherBase_lockKey";
    FileLock.setConfig( { logger: this.#config.logger, _debug: this.#config._debug } as FileLockConfig );
    Contracts.setConfig( { logger: this.#config.logger, debug: this.#config._debug })
  }

  /**
   * Get price information.
   * @param ticker  A ticker symbol, or an array of ticker symbols. 
   * @param options Options
   * @returns A 'Promise' that resolves to market data corresponding to ticker symbol(s), or to informations about data fetch error.
   */
  public async getPrice(ticker: string | string[], options: O = {} as O): Promise<(MarketPrice | MarketDataError | (MarketPrice | MarketDataError)[])> {
    return this.#getData(ticker, { ...options, ticker, dataType: 'price' });
  }

  /**
   * @abstract
   * Analyze the response and generate price data. 
   * *One data entry is generated per response.
   */
  protected abstract _buildPrice(_response: FetchResponse, _options: O): Promise<{ data: MarketPrice | MarketDataError, isCached?: boolean }>;

  ///**
  // * Parse the response and generate candlestick data.
  // * *Note: One data entry is generated per response.
  // */
  //protected abstract _buildCandle(_response: FetchResponse, _options: InternalOptions<O>): Promise<[Candlestick | MarketDataError, boolean]>;

  /**
   * @abstract
   * Generate a request to retrieve price information for a single code.
   */
  protected abstract _buildPriceRequest(ticker: string, _options: O): FetchRequest | null;

  /**
   * @abstract
   * Check whether the ticker symbol is correct. If it is invalid, throw an error.
   */
  protected abstract _isValidTicker(_ticker: string): boolean;

  /**
   * Set (or update) cache information
   * @param key cache key.
   * @returns Cached data corresponding to `key`. If it does not exist, `undefined`.
   */
  protected async _getCache(key: string): Promise<Record<string, unknown> | undefined> {
    return (await this.#cache.get(key)) as Record<string, unknown> | undefined
  }

  /**
   * Response parsing. 
   * A function designed to handle one stock per response. To support multiple stocks within a single response, override this class and implement the necessary logic.
   * @param response Fetch response.
   * @param options Options.
   * @returns A promise that resolves to the fetched data and cache status.
   */
  protected async _parseResponse(response: FetchResponse, options: InternalOptions<O>): Promise<{ data: MarketPrice | MarketDataError, isCached?: boolean }> {
    try {
      return response.error ?
          //[new MarketDataError(response.errorMsg + response.bodyText, { ticker: 'ERR_DATA_FETCH', ticker: response.ticker }), false] :
          {
            data: new MarketDataFetchError(response.errorMsg + response.bodyText, { 
              status: response.status, 
              statusText: response.statusText,
              ticker: response.ticker 
            }), 
            isCached: false
           } : await this.#buildData(response, options); 
    }
    catch (err) {
      this.#config.logger.trace(err);
      if (err instanceof MarketDataFetchError) {
        return {
          data: err/*new MarketDataError(err.message, { ticker: response.ticker })*/, 
          isCached: false
        };
      }
      throw err;
    }
  }

  /**
   * Set (or update) cache information.
   * @param key Cache key.
   * @param data Data to be cached.
   * @param options Options.
   * @returns A `Promise` that resolves to `void`.
   */
  protected async _setCache(key: string, data: unknown, options: O): Promise<void> {
    if (!this.#config.cache) return;
    const ttlMs = options.cacheTtl ?? this.#config.cacheTtl;
    if (ttlMs <= 0) return;
    await this.#cache.set(key, data, { ttlMs });
  }

  /**
   * @internal
   * Analyze the response and generate data. 
   * Generates one data item per response.
   */
  async #buildData(response: FetchResponse, options: InternalOptions<O>): Promise<{ data: MarketPrice | MarketDataError, isCached?: boolean }> {
    /* It will make a comeback once it starts handling candle data as well.
    const build = {
      candle: () => this._buildCandle(response, options),
      price:  () => this._buildPrice(response, options)
    };
    return build[options.target]();
    */
   return await this._buildPrice(response, options);
  } 

  /**
   * @internal
   * Generate and retrieve request arrays and cached data arrays.
   * @param tickers - Ticker symbol array.
   * @param options - Options.
   */
  async #buildRequestsAndGetCache(tickers: string[], options: InternalOptions<O>): Promise<{ requests: FetchRequest[], cachedData: (MarketPrice|MarketDataError)[] }> {
    const cachedData = [];
    const requests = [];
    const dataClass = MarketPrice;
    const errorClass = MarketDataError;

    // Fetch data
    for (let ticker of tickers) {
      ticker = ticker.trim().toUpperCase();
      const request = this.#validateTickerAndBuildRequest(ticker, options, cachedData);
      if (request) {
        const cached = (await this.#cache.get(request.key)) as Record<string, unknown> | undefined;
        // Add to the request if the cache is invalid
        if (!cached || options.refreshCache) {
          this.#config.logger.trace(request);
          requests.push(request);
        }
        // Add valid cache to cachedData.
        else {
          this.#config.logger.trace(cached);
          cachedData.push(cached.error ? errorClass.fromObject(cached) : dataClass.fromObject(cached));
        }
      }
    }
    return { requests, cachedData };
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
        const { requests, cachedData } = await this.#buildRequestsAndGetCache(tickers, options);
        this.#config.logger.trace(requests, cachedData);
        if (requests.length > 0) {
          try {
            responses = await this.#fetchContents(requests);
            this.#config.logger.trace(responses);
            for (let i = 0; i < responses.length; i++) {
              const { data, isCached } = await this._parseResponse(responses[i], options);
              this.#config.logger.trace(data);
              cachedData.push(data);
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
          const found = cachedData.find(data => String(data.ticker).toUpperCase() === String(ticker).toUpperCase());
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
