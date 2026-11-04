  import { type MarketType, type Options } from './Types.ts';
  import { MarketPrice  } from './MarketPrice.ts';
  import { MarketDataError } from './Errors.ts';

  /**
   * マーケット情報取得インターフェイス
   * 
   * 実装class毎に以下(市場種別の登録)を必ず実装すること。
   * MarketTypeMap[Class.name] = one of `MarketType`;
   */
  export interface MarketInterface {
   
    /**
     * 指定銘柄の価格情報を取得する。
     * @param code 銘柄コード、または、銘柄コード配列。  
     * @param options オプション。
     */
    getPrice(code: string | string[], options: Options): Promise<(MarketPrice | MarketDataError | (MarketPrice | MarketDataError)[])>;

    /**
     * 対応するマーケット種別
     */
    marketType: MarketType;

  }

//  MarketInterface.marketType: MarketType = 'UNKNOWN';
export const MarketTypeMap = new Map<Function, MarketType>();

/** 以下クラス実装サンプル */
/*
export class TestFetcher extends MarketDataFetcher implements MarketFetcherInterface {
  public readonly marketType: MarketType = 'JPSTOCK';
  public constructor(config: Config) {
    super(config);
    MarketTypeMap.set(TestFetcher, this.marketType);
  }
  public getPrice(ticker: string | string[], _options: Options): Promise<(MarketPrice | MarketDataError | (MarketPrice | MarketDataError)[])> {
    return super._getData(ticker, options);
}

*/