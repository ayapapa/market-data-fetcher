import { type MarketType } from './Types.ts';

/**
 * Mapping table for supported cryptocurrency tickers and their names. 
 * > **Note:**
 * > Expand this table as needed. 
 * > This table represents the union of all tickers supported by the various cryptocurrency fetchers. 
 * > In the initial version (as of July 2026), it is limited to only those tickers that I wish to track. 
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
 * Mapping table for supported currency pairs (ticker, name, and currency type)
 * > **Note:**
 * > Expand as needed.
 * > This table represents the union of all tickers supported by the various cryptocurrency fetchers.
 * > In the initial version (as of July 2026), it is limited to only those tickers that I wish to track.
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
 * Mapping table for supported cryptocurrency tickers and names. 
 * > **Note:**
 * > Expand as needed. 
 * > This table serves as the union of all tickers supported by the various cryptocurrency fetchers. 
 * > In the initial version (as of July 2026), it is limited to only those tickers that I wish to track. 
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
   * Determine whether it is a metal symbol.
   * @param ticker Ticker symbol.
   * @returns 'true' if `ticker' is metal ticker symbol.
   * > **Note:**
   * > To add a ticker, please extend `MetalTickerMap`. 
   */
  isMetal(ticker: string) {
    ticker = ticker.trim().toUpperCase();
    return Boolean(MetalTickerMap[ticker]);
  },

  /**
   * Determine whether the input is a currency pair symbol.
   * @param ticker Ticker symbol.
   * @returns 'true' if `ticker' is currency-pair ticker symbol.
   * > **Note:**
   * > To add a new ticker, please extend `CurrencyPairMap`.
   */
  isCurrency(ticker: string) {
    ticker = ticker.trim().toUpperCase();
    return Boolean(CurrencyPairMap[ticker]);
  },

  /**
   * Determines whether a given string is a cryptocurrency ticker symbol.
   * @param ticker Ticker symbol.
   * @returns 'true' if `ticker' is crypto currency ticker symbol.
   * > **Note:**
   * > To add more ticker symbols, please extend `CryptoTickerMap`.
   */
  isCrypto(ticker: string) {
    ticker = ticker.trim().toUpperCase();
    return Boolean(CryptoTickerMap[ticker]);
  },

  /**
   * Determines whether the input is a ticker symbol for a Japanese stock, ETF, ETN, or REIT.
   * @param ticker Ticker symbol.
   * @returns 'true' if `ticker' is JP stock ticker symbol.
   * > **Note:**
   * > Based on the rules for assigning ticker symbols to Japanese stocks as of July 2026.
   */
  isJpStock(ticker: string) {
    ticker = ticker.trim().toUpperCase();
    // Check whether it starts with a digit, followed by a sequence of letters/digits, a digit, another sequence of letters/digits,
    // and finally an optional digit or letter.   
    return /^\d[A-HJ-NP-UWX\d]\d[A-HJ-NP-UWX\d]([0-9A-DF-HJ-NP-UWX])?$/.test(String(ticker));
  },

  /**
   * Determines whether the input is a ticker symbol for a U.S. stock, ETF, ETN, or REIT.
   * @param ticker Ticker symbol.
   * @returns 'true' if `ticker' is US stock ticker symbol.
   * > **Note:**
   * > Based on the rules for assigning ticker symbols to U.S. stocks as of July 2026.
   */
  isUsStock(ticker: string) {
    ticker = ticker.trim().toUpperCase();
    return /^[A-Z]{1,5}(\.[A-Z])?$/.test(ticker);
  },

  /**
   * Determine whether the input is a Japan Investment Trusts Association (JITA) code.
   * @param ticker Ticker symbol.
   * @returns 'true' if `ticker' is JITA code.
   * > **Note:**
   * > Based on the rules for assigning Japan Investment Trusts Association (JITA) codes as of July 2026.
   */
  isJpFund(ticker: string) {
    ticker = ticker.trim().toUpperCase();
    return /^[0-9A-Z]{8}$/.test(String(ticker));
  },
}
