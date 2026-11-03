  import { type MarketType } from './Types.ts';
  import { type Options } from './Options.ts';
  import { MarketPrice  } from './MarketPrice.ts';
  import { MarketDataError,  } from './Errors.ts';

  /**
   * マーケット情報取得インターフェイス
   * 
   * 実装class毎に以下(市場種別の登録)を必ず実装すること。
   * MarketTypeMap[Class.name] = one of `MarketType`;
   */
  export interface MarketInterface {
   
    /**
     * 指定銘柄の価格情報を取得する。
     * @param {string | string[]}   tickers      銘柄コード、または、銘柄コード配列。  
     * @param {Object.<string, *>}  [options] 任意のキーを持ちうるオプションオブジェクト。
     * コンストラクト時に渡されたオプションの同名キーがある場合は、本値が優先される。代表的なキー:
     * - refresh: boolean型。キャッシュ更新フラグ。省略時はfalse。true指定時はキャッシュされた株価情報を無効化する。
     * - cacheExpirationTimeInSec: number型。キャッシュ有効期間[秒] 。省略時は300。
     * - lockTimeoutInSec: number型。ロック取得までの最大待ち時間[秒]。排他制御不要時は0未満を指定。デフォルトは、コンストラクタに渡された値。
     * - muteFetchExceptions: boolean型。フェッチ時エラー(HTTPエラー、レスポンス解析エラー)時の例外抑止フラグ。
     *    true の場合、レスポンス コードが失敗を示しても例外をスローしない。デフォルトはtrue
     * @return {Promise<(MarketPrice | MarketDataError | (MarketPrice|MarketDataError)[])>}
     */
    getPrice: (ticker: string | string[], options: Options) => Promise<(MarketPrice | MarketDataError | (MarketPrice|MarketDataError)[])>;

    /**
     * 対応するマーケット種別
     * @return {MarketType}
     */
    marketType: MarketType;

  }

//  MarketInterface.marketType: MarketType = 'UNKNOWN';
export const MarketTypeMap = {} as Record<string, MarketType>;

/** 以下クラス実装サンプル */
/*
export class Hoge implements MarketFetcherInterface {
  public getPrice(_ticker: string | string[], _options: Options): Promise<(MarketPrice | MarketDataError | (MarketPrice | MarketDataError)[])> {
    return 0 as any;
  }

  public get marketType(): MarketType { return 'UNKNOWN'; }
}
MarketTypeMap[Hoge.name] = 'JPFUND';
*/