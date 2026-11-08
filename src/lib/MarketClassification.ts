import { type MarketType } from './Types.ts';

/**
 * 対応可能な仮想通貨ティッカー-名前マッピングテーブル。
 * 必要に応じて、拡張すること。
 * 本テーブルは、全ての仮想通貨フェッチャーが取り扱い可能なティッカーリストの和集合の位置づけ。
 * 初期バージョン(2025/4時点)では、自分が管理したいティッカーのみに絞っている。
 */
const CryptoTickerMap = {
    BTC:  "BITCOIN",
    ETH:  "ETHEREUM",
    BCH:  "BITCOIN CASH",
    XRP:  "RIPPLE",
    SOL:  "SOLANA",
    LINK: "CHAIN LINK",
    MONA: "MONACOIN",
    XEM:  "NEM"
  } as Record<string, string>;

  /**
   * 対応可能な通貨ペアティッカー-名前・通貨種別マッピングテーブル
   * 必要に応じて、拡張すること
   * 本テーブルは、全ての仮想通貨フェッチャーが取り扱い可能なティッカーリストの和集合の位置づけ
   * 初期バージョン(2025/4時点)では、自分が管理したいティッカーのみに絞っている
   */
const CurrencyPairMap = {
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
  } as Record<string, { currency: string, name: string }>;

/**
 * 対応可能な仮想通貨ティッカー-名前マッピングテーブル。
 * 必要に応じて、拡張すること。
 * 本テーブルは、全ての仮想通貨フェッチャーが取り扱い可能なティッカーリストの和集合の位置づけ。
 * 初期バージョン(2025/4時点)では、自分が管理したいティッカーのみに絞っている。
 */
const MetalTickerMap = {
  XAU:  "Gold",
  XAG:  "Silver",
  XCU:  "Copper",
  XPT:  "Platinum",
  XPD:  "Palladium",
} as Record<string, string>;

/**
 * 銘柄コード等を判定するクラス
 * 日本株・ETF、日本投信、米株・ETFなどを判定する。
 * 現状(2026/03時点)の規定に基づくものであり、
 * 規定に従っていても未割当の場合があることに注意。
 */
export const MarketClassification = {
  /**
   * 株式・通貨・投信などのコードを分類する
   * @param {string|number} code 銘柄コード・シンボル
   * @return {MarketType|null} "CRYPTO", "JPFUND", "JPSTOCK", "USSTOCK", "CURRENCY" のいずれか、判別できない場合は null
   */
  classify(code: string): MarketType | undefined {
    if (this.isCrypto(code)) return 'CRYPTO';
    if (this.isMetal(code)) return 'METAL';
    if (this.isJpFund(code)) return 'JPFUND';
    if (this.isJpStock(code)) return 'JPSTOCK';
    if (this.isUsStock(code)) return 'USSTOCK';
    if (this.isCurrency(code)) return 'CURRENCY';
    return undefined;
  },

  /**
   * メタルシンボルかどうかを判定する
   * @param {string} code
   * @return {boolean}
   */
  isMetal(code: string) {
    code = code.trim().toUpperCase();
    return Boolean(MetalTickerMap[code]);
  },

  /**
   * 通貨ペアシンボルかどうかを判定する
   * @param {string} code
   * @return {boolean}
   */
  isCurrency(code: string) {
    code = code.trim().toUpperCase();
    return Boolean(CurrencyPairMap[code]);
  },

  /**
   * 仮想通貨ティッカーシンボルかどうかを判定する
   * @param {string} code
   * @return {boolean}
   */
  isCrypto(code: string) {
    code = code.trim().toUpperCase();
    return Boolean(CryptoTickerMap[code]);
  },

  /**
   * 日本の株・ETF・ETN・REITの銘柄コードであるかを判定する
   * @param {string | number} code
   * @return {boolean}
   */
  isJpStock(code: string) {
    code = code.trim().toUpperCase();
    // 先頭が数値、続いてアルファベット・数字、数字、アルファベット・数字、
    // 最後に省略可能な数字またはアルファベットであるかをチェックする
    return /^\d[A-HJ-NP-UWX\d]\d[A-HJ-NP-UWX\d]([0-9A-DF-HJ-NP-UWX])?$/.test(String(code));
  },

  /**
   * 米の株・ETF・ETN・REITのティッカーシンボルであるかを判定する
   * @param {string} code
   * @return {boolean}
   */
  isUsStock(code: string) {
    code = code.trim().toUpperCase();
    return /^[A-Z]{1,5}(\.[A-Z])?$/.test(code);
  },

  /**
   * 日本投信協会コードであるかを判定する
   * @param {string | number} code
   * @return {boolean}
   */
  isJpFund(code: string) {
    code = code.trim().toUpperCase();
    return /^[0-9A-Z]{8}$/.test(String(code));
  },
}
