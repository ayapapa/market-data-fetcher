/** 
 * Asynchronous sleep. 
 * @param ms  Sleep time in milliseconds.
 * @returns A promise that resolves when the timer completes.
 */
export async function sleepAsync(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/** 
 * Build url. 
 * @param url     URL string.
 * @param params  Query parameters to be added to the `url`.
 * @returns URL with encoded parameters.
 */
export function buildUrl(url: string, params = {} as Record<string, unknown>): string {
  const u = new URL(url);
  for (const [k, v] of Object.entries(params)) {
    u.searchParams.set(k, String(v));
  }
  return u.toString();
}