import { type Options } from './Types.ts';
import { MarketPrice  } from './MarketPrice.ts';
import { MarketDataError } from './Errors.ts';

/**
 * マーケット情報取得インターフェイス
 */
export interface MarketDataFetcherInterface {
  
  /**
   * 指定銘柄の価格情報を取得する。
   * @param code    銘柄コード、または、銘柄コード配列。  
   * @param options オプション。
   */
  getPrice(code: string | string[], options?: Options): Promise<(MarketPrice | MarketDataError | (MarketPrice | MarketDataError)[])>;

}
