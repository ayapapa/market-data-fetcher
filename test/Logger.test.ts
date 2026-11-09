import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest';
//import { type Config, type CurrencyType, type FetchMode, type FetchRequest, type FetchResponse, type LogProvider, type MarketType, type Options,  } from "../src/lib/Types.ts";
import { DefaultLogger, type DefaultLoggerConfig } from '../src/lib/DefaultLogger.ts';

let config: DefaultLoggerConfig;

beforeEach(() => {
  vi.restoreAllMocks();
  config = DefaultLogger.getConfig();
});

afterEach(() => {
  vi.restoreAllMocks();
  DefaultLogger.setConfig(config);
});

describe('DefaultLogger test.', () => {

  it('DefaultLogger Config', () => {
    expectTypeOf<DefaultLoggerConfig>().toEqualTypeOf<{
      debug?: boolean;
    }>();
  });

  it('DefaultLogger set/getConfig', () => {
    const org = DefaultLogger.getConfig();
    expect(org).toMatchObject({ debug: false });
    DefaultLogger.setConfig({});
    expect(DefaultLogger.getConfig()).toMatchObject(org);
    DefaultLogger.setConfig({ debug: true });
    expect(DefaultLogger.getConfig()).toMatchObject({ debug: true });
    DefaultLogger.setConfig({ });
    expect(DefaultLogger.getConfig()).toMatchObject({ debug: true });
    DefaultLogger.setConfig({ debug: false });
    expect(DefaultLogger.getConfig()).toMatchObject({ debug: false });
  });

  const trace = DefaultLogger.trace;
  const debug = DefaultLogger.debug;
  const log = DefaultLogger.log;
  const info = DefaultLogger.info;
  const warn = DefaultLogger.warn;
  const error = DefaultLogger.error;
  const fatal = DefaultLogger.fatal;

  let traceArg: unknown, debugArg: unknown, logArg: unknown, infoArg: unknown, warnArg: unknown, errorArg: unknown, fatalArg: unknown;
  let spies = [vi.spyOn(console, 'trace')];
  spies[0].mockRestore();

  function setSpies() {
    traceArg = debugArg = logArg = infoArg = warnArg = errorArg = fatalArg = undefined;
    const spyTrace = vi.spyOn(console, 'trace').mockImplementation(() => {});
    const spyDebug = vi.spyOn(console, 'debug').mockImplementation(() => {});
    const spyLog = vi.spyOn(console, 'log').mockImplementation(() => {});
    const spyInfo = vi.spyOn(console, 'info').mockImplementation(() => {});
    const spyWarn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const spyError = vi.spyOn(console, 'error').mockImplementation(() => {});
    spies = [spyTrace, spyDebug, spyLog, spyInfo, spyWarn, spyError];
    spies.push(vi.spyOn(DefaultLogger, 'trace').mockImplementation((arg) => {traceArg = arg; trace(arg)}));
    spies.push(vi.spyOn(DefaultLogger, 'debug').mockImplementation((arg) => {debugArg = arg; debug(arg)}));
    spies.push(vi.spyOn(DefaultLogger, 'log').mockImplementation((arg) => {
      logArg = arg; log(arg)
    }));
    spies.push(vi.spyOn(DefaultLogger, 'info').mockImplementation((arg) => {infoArg = arg; info(arg)}));
    spies.push(vi.spyOn(DefaultLogger, 'warn').mockImplementation((arg) => {warnArg = arg; warn(arg)}));
    spies.push(vi.spyOn(DefaultLogger, 'error').mockImplementation((arg) => {errorArg = arg; error(arg)}));
    spies.push(vi.spyOn(DefaultLogger, 'fatal').mockImplementation((arg) => {fatalArg = arg; fatal(arg)}));
  }

  function restoreMocks() {
    spies.forEach(s => s.mockRestore());
  }

  it('DefaultLogger debug mode', () => {
    setSpies();
    const [spyTrace, spyDebug, spyLog, spyInfo, spyWarn, spyError] = spies;
    try {
      DefaultLogger.setConfig({ debug: true });
      DefaultLogger.trace("trace");
      expect(traceArg).toBe('trace');
      expect(spyTrace).toHaveBeenCalledTimes(0);
      expect(spyDebug).toHaveBeenCalledTimes(1);
      expect(spyDebug).toHaveBeenCalledWith("trace");

      DefaultLogger.debug("debug");
      expect(debugArg).toBe('debug');
      expect(spyDebug).toHaveBeenCalledTimes(2);
      expect(spyDebug).toHaveBeenCalledWith("debug");
      
      DefaultLogger.log("log");
      expect(logArg).toBe('log');
      expect(spyLog).toHaveBeenCalledTimes(1);
      expect(spyLog).toHaveBeenCalledWith("log");
      
      DefaultLogger.info("info");
      expect(infoArg).toBe('info');
      expect(spyInfo).toHaveBeenCalledTimes(1);
      expect(spyInfo).toHaveBeenCalledWith("info");
      
      DefaultLogger.warn("warn");
      expect(warnArg).toBe('warn');
      expect(spyWarn).toHaveBeenCalledTimes(1);
      expect(spyWarn).toHaveBeenCalledWith("warn");
      
      DefaultLogger.error("error");
      expect(errorArg).toBe('error');
      expect(spyError).toHaveBeenCalledTimes(1);
      expect(spyError).toHaveBeenCalledWith("error");
      
      DefaultLogger.fatal("fatal");
      expect(fatalArg).toBe('fatal');
      expect(spyError).toHaveBeenCalledTimes(2);
      expect(spyError).toHaveBeenCalledWith("fatal");
    }
    finally {
      restoreMocks();
    }
  });

  it('DefaultLogger debug mode off', () => {
    setSpies();
    const [spyTrace, spyDebug, spyLog, spyInfo, spyWarn, spyError] = spies;
    try {
      DefaultLogger.setConfig({ debug: false });
      DefaultLogger.trace("trace");
      expect(traceArg).toBe('trace');
      expect(spyTrace).toHaveBeenCalledTimes(0);
      expect(spyDebug).toHaveBeenCalledTimes(0);

      DefaultLogger.debug("debug");
      expect(debugArg).toBe('debug');
      expect(spyDebug).toHaveBeenCalledTimes(0);

      DefaultLogger.log("log");
      expect(logArg).toBe('log');
      expect(spyLog).toHaveBeenCalledTimes(1);
      expect(spyLog).toHaveBeenCalledWith("log");
      
      DefaultLogger.info("info");
      expect(infoArg).toBe('info');
      expect(spyInfo).toHaveBeenCalledTimes(1);
      expect(spyInfo).toHaveBeenCalledWith("info");
      
      DefaultLogger.warn("warn");
      expect(warnArg).toBe('warn');
      expect(spyWarn).toHaveBeenCalledTimes(1);
      expect(spyWarn).toHaveBeenCalledWith("warn");
      
      DefaultLogger.error("error");
      expect(errorArg).toBe('error');
      expect(spyError).toHaveBeenCalledTimes(1);
      expect(spyError).toHaveBeenCalledWith("error");
      
      DefaultLogger.fatal("fatal");
      expect(fatalArg).toBe('fatal');
      expect(spyError).toHaveBeenCalledTimes(2);
      expect(spyError).toHaveBeenCalledWith("fatal");
    }
    finally {
      restoreMocks();
    }
  });

});
