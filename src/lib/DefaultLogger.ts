import { type LogProvider } from './Types.ts';

/**
 * Default logger configration/
 */
export interface DefaultLoggerConfig {
  debug?: boolean
}

/**
 * Default logger.
 */
export const DefaultLogger = {
  /**
   * trace. 
   * Use `console.debug` to output information only when in debug mode.
   * @param args Arguments.
   */
  trace: (...args: unknown[]) => {
    if (DefaultLogger._debug) console.debug(...args);
  },
  /**
   * debug. 
   * Use `console.debug` to output information only when in debug mode.
   * @param args Arguments.
   */
  debug: (...args: unknown[]) => {
    if (DefaultLogger._debug) console.debug(...args);
  },
  /**
   * log. 
   * Use `console.log` to output information.
   * @param args Arguments.
   */
  log: (...args: unknown[]) => { console.log(...args) },
  /**
   * info. 
   * Use `console.info` to output information.
   * @param args Arguments.
   */
  info: (...args: unknown[]) => { console.info(...args) },
  /**
   * warn. 
   * Use `console.warn` to output information.
   * @param args Arguments.
   */
  warn: (...args: unknown[]) => { console.warn(...args) },
  /**
   * error. 
   * Use `console.error` to output information.
   * @param args Arguments.
   */
  error: (...args: unknown[]) => { console.error(...args) },
  /**
   * fatal. 
   * Use `console.error` to output information.
   * @param args Arguments.
   */
  fatal: (...args: unknown[]) => { console.error(...args) },
  /**
   * Get configuration.
   * @returns Current configuration.
   */
  getConfig(): Readonly<DefaultLoggerConfig> {
    return { debug: DefaultLogger._debug };
  },
  /**
   * Set configuration.
   * @param config - Configuration.
   * @param config.debug - If 'true', debug mode is enabled; if 'false', the opposite applies.
   */
  setConfig(config: DefaultLoggerConfig) {
    DefaultLogger._debug = config.debug ?? DefaultLogger._debug;
  },
  /**
   * @internal
   */
  _debug: false,
} as Required<LogProvider> & {
  getConfig: () => Readonly<DefaultLoggerConfig>,
  setConfig: (config: DefaultLoggerConfig) => void, 
  _debug: boolean 
};
