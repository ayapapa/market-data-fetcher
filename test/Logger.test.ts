import { afterEach, beforeEach, describe, expect, /*expectTypeOf,*/ it, vi } from 'vitest';
//import { type Config, type CurrencyType, type FetchMode, type FetchRequest, type FetchResponse, type LogProvider, type MarketType, type Options,  } from "../src/lib/Types.ts";
import { DefaultLogger } from '../src/lib/Logger.ts';

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('FileLockOptions test.', () => {

  it('DefaultLogger', () => {
    let traceArg, debugArg;
    const orgTrace = DefaultLogger.trace;
    const orgDebug = DefaultLogger.debug;
    const spyTrace = vi.spyOn(DefaultLogger, 'trace').mockImplementation((arg) => {traceArg = arg; orgTrace(arg)});
    const spyDebug = vi.spyOn(DefaultLogger, 'debug').mockImplementation((arg) => {debugArg = arg; orgDebug(arg)});
    try {
      DefaultLogger.setConfig({ debug: true });
      DefaultLogger.trace("trace");
      DefaultLogger.debug("debug");
      expect(traceArg).toBe('trace');
      expect(debugArg).toBe('debug');
    }
    finally {
      spyTrace.mockRestore();
      spyDebug.mockRestore();
    }
  });

});
