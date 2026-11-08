import { type LogProvider } from './Types.ts';

export const DefaultLogger = {
  trace: (...args: unknown[]) => {
    if (DefaultLogger._debug) console.debug(...args);
  },
  debug: (...args: unknown[]) => { if (DefaultLogger._debug) console.debug(...args); },
  log: console.log.bind(console),
  info: console.info.bind(console),
  warn: console.warn.bind(console),
  error: console.error.bind(console),
  fatal: console.error.bind(console),
  _debug: false,
  setConfig(config: {debug?: boolean}) {
    DefaultLogger._debug = config.debug ?? false;
  },
} as LogProvider & { setConfig: (config: {debug?: boolean}) => void,_debug: boolean };
