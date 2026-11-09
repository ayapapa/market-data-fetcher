import { createContracts } from "@ayapapa-npm/contracts-js";
import { DefaultLogger } from './DefaultLogger.ts';
export const Contracts = createContracts({ logger: DefaultLogger });
export const { ENSURE, ENSURE_DEBUG, REQUIRE, REQUIRE_DEBUG, VERIFY, VERIFY_DEBUG } = Contracts;
