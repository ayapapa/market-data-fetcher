import { type Options } from './Types.ts';
import { MarketPrice  } from './MarketPrice.ts';
import { MarketDataError } from './Errors.ts';

/** Market data fetcher interface. */
export interface MarketDataFetcherInterface {
  
  /**
   * Get market price information.
   * @param ticker  Ticker symbol.  
   * @param options Options.
   */
  getPrice(ticker: string | string[], options?: Options): Promise<(MarketPrice | MarketDataError | (MarketPrice | MarketDataError)[])>;

}
