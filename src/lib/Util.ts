/** 
 * @internal
 * Asynchronous sleep. 
 */
export async function sleepAsync(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/** 
 * Build url. 
 * @param url     URL string.
 * @param params  Query parameters to be added to the `url`.
 */
export function buildUrl(url: string, params = {} as Record<string, unknown>) {
  const u = new URL(url);
  for (const [k, v] of Object.entries(params)) {
    u.searchParams.set(k, String(v));
  }
  return u.toString();
}