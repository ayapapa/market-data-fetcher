import { type MarketType } from './Types.ts';

/**
 * 対応可能な仮想通貨ティッカー-名前マッピングテーブル。
 * > **Note:**
 * > 必要に応じて、拡張すること。
 * > 本テーブルは、全ての仮想通貨フェッチャーが取り扱い可能なティッカーリストの和集合の位置づけ。
 * > 初期バージョン(2026年7月時点)では、自分が管理したいティッカーのみに絞っている。
 */
export const CryptoTickerMap = {
    BTC:  "BITCOIN",
    ETH:  "ETHEREUM",
    BCH:  "BITCOIN CASH",
    XRP:  "RIPPLE",
    SOL:  "SOLANA",
    LINK: "CHAIN LINK",
    MONA: "MONACOIN",
    XEM:  "NEM"
  } as const as Record<string, string>;

  /**
   * 対応可能な通貨ペアティッカー-名前・通貨種別マッピングテーブル
   * > **Note:**
   * > 必要に応じて、拡張すること
   * > 本テーブルは、全ての仮想通貨フェッチャーが取り扱い可能なティッカーリストの和集合の位置づけ
   * > 初期バージョン(2026年7月時点)では、自分が管理したいティッカーのみに絞っている
   */
export const CurrencyPairMap = {
    USDJPY: {currency: "JPY", name: "USD/JPY"},
    EURJPY: {currency: "JPY", name: "EUR/JPY"},
    GBPJPY: {currency: "JPY", name: "GBP/JPY"},
    AUDJPY: {currency: "JPY", name: "AUD/JPY"},
    NZDJPY: {currency: "JPY", name: "NZD/JPY"},
    CADJPY: {currency: "JPY", name: "CAD/JPY"},
    CHFJPY: {currency: "JPY", name: "CHF/JPY"},
    MXNJPY: {currency: "JPY", name: "MXN/JPY"},
    ZARJPY: {currency: "JPY", name: "ZAR/JPY"},
    TRYJPY: {currency: "JPY", name: "TRY/JPY"},
    EURUSD: {currency: "USD", name: "EUR/USD"},
    GBPUSD: {currency: "USD", name: "GBP/USD"},
    AUDUSD: {currency: "USD", name: "AUD/USD"},
    NZDUSD: {currency: "USD", name: "NZD/USD"},
    USDCHF: {currency: "CHF", name: "USD/CHF"},
    USDCAD: {currency: "CAD", name: "USD/CAD"},
    EURGBP: {currency: "GBP", name: "EUR/GBP"},
    EURCHF: {currency: "CHF", name: "EUR/CHF"},
  }  as const as Record<string, { currency: string, name: string }>;

/**
 * 対応可能な仮想通貨ティッカー-名前マッピングテーブル。
   * > **Note:**
 * 必要に応じて、拡張すること。
 * 本テーブルは、全ての仮想通貨フェッチャーが取り扱い可能なティッカーリストの和集合の位置づけ。
 * 初期バージョン(2026年7月時点)では、自分が管理したいティッカーのみに絞っている。
 */
export const MetalTickerMap = {
  XAU:  "Gold",
  XAG:  "Silver",
  XCU:  "Copper",
  XPT:  "Platinum",
  XPD:  "Palladium",
} as const as Record<string, string>;

/**
 * A class for identifying ticker symbols and similar identifiers. 
 * It identifies Japanese stocks/ETFs, Japanese investment trusts, U.S. stocks/ETFs, etc.
 * Note that this is based on the rules in effect as of March 2026,
 * and that some identifiers may remain unassigned even if they conform to these rules.
 * > **Note:**
 * > Please also refer to the notes for each check function (isXXXX).
 */
export const MarketClassification = {
  /**
   * Classify codes for assets such as stocks, currencies, and investment trusts.
   * @param ticker Ticker symbol.
   * @returns The `MarketType` corresponding to the `ticker`, or `undefined` if it cannot be determined. 
   * > **Note:**
   * > The order of evaluation is: 'CRYPTO', 'METAL', 'JPFUND', 'JPSTOCK', 'USSTOCK', 'CURRENCY'.
   */
  classify(ticker: string): MarketType | undefined {
    if (this.isCrypto(ticker)) return 'CRYPTO';
    if (this.isMetal(ticker)) return 'METAL';
    if (this.isJpFund(ticker)) return 'JPFUND';
    if (this.isJpStock(ticker)) return 'JPSTOCK';
    if (this.isUsStock(ticker)) return 'USSTOCK';
    if (this.isCurrency(ticker)) return 'CURRENCY';
    return undefined;
  },

  /**
   * メタルシンボルかどうかを判定する
   * @param ticker Ticker symbol.
   * > **Note:**
   * > 対象tickerを追加したい場合は、`MetalTickerMap`を拡張してください。
   */
  isMetal(ticker: string) {
    ticker = ticker.trim().toUpperCase();
    return Boolean(MetalTickerMap[ticker]);
  },

  /**
   * 通貨ペアシンボルかどうかを判定する
   * @param ticker Ticker symbol.
   * > **Note:**
   * > 対象tickerを追加したい場合は、`CurrencyPairMap`を拡張してください。
   */
  isCurrency(ticker: string) {
    ticker = ticker.trim().toUpperCase();
    return Boolean(CurrencyPairMap[ticker]);
  },

  /**
   * 仮想通貨ティッカーシンボルかどうかを判定する
   * @param ticker Ticker symbol.
   * > **Note:**
   * > 対象tickerを追加したい場合は、`CryptoTickerMap`を拡張してください。
   */
  isCrypto(ticker: string) {
    ticker = ticker.trim().toUpperCase();
    return Boolean(CryptoTickerMap[ticker]);
  },

  /**
   * 日本の株・ETF・ETN・REITの銘柄コードであるかを判定する
   * @param ticker Ticker symbol.
   * > **Note:**
   * > 2026年7月時点の日本株銘柄コード付与ルールに基づいています。
   */
  isJpStock(ticker: string) {
    ticker = ticker.trim().toUpperCase();
    // 先頭が数値、続いてアルファベット・数字、数字、アルファベット・数字、
    // 最後に省略可能な数字またはアルファベットであるかをチェックする
    return /^\d[A-HJ-NP-UWX\d]\d[A-HJ-NP-UWX\d]([0-9A-DF-HJ-NP-UWX])?$/.test(String(ticker));
  },

  /**
   * 米の株・ETF・ETN・REITのティッカーシンボルであるかを判定する
   * @param ticker Ticker symbol.
   * > **Note:**
   * > 2026年7月時点の米株ティッカーシンボル付与ルールに基づいています。
   */
  isUsStock(ticker: string) {
    ticker = ticker.trim().toUpperCase();
    return /^[A-Z]{1,5}(\.[A-Z])?$/.test(ticker);
  },

  /**
   * 日本投信協会コードであるかを判定する
   * @param ticker Ticker symbol.
   * > **Note:**
   * > 2026年7月時点の日本投信協会コード付与ルールに基づいています。
   */
  isJpFund(ticker: string) {
    ticker = ticker.trim().toUpperCase();
    return /^[0-9A-Z]{8}$/.test(String(ticker));
  },
}
