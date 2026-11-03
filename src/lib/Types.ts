/** Currency type. */
export type CurrencyType = 'JPY' | 'USD';

/**
 * フェッチ対象のURLと生成データのキャッシュKeyなど
 * @interface FetchRequest
 */
export interface FetchRequest {
  url: string;
  key: string;
  code: string | string[];
  headers?: Record<string, string>;
}

/**
 * フェッチ結果
 * @interface FetchResponse
 */
export interface FetchResponse {
  status: number;
  statusText: string;
  bodyText: string;
  code: string | string[];
  key: string;
  time: number;
  error?: boolean;
  errorMsg?: string;
}

/** Logger */
export type LogProvider = Pick<Console, 'trace' | 'debug' | 'log' | 'info' | 'warn' | 'error'> & {fatal?: (...args: unknown[]) => void};

/** Market type. */
export type MarketType = 'CRYPTO' | 'JPFUND' | 'JPSTOCK' | 'USSTOCK' | 'CURRENCY' | 'METAL' | 'UNKNOWN';

