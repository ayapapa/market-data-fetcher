import { createContracts } from "@ayapapa-npm/contracts-js";
import { logger } from './Logger.ts';
export const { ENSURE, ENSURE_DEBUG, REQUIRE, REQUIRE_DEBUG } = createContracts({ logger });