[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / Config

# Interface: Config

Defined in: [src/lib/Types.ts:4](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L4)

Configuration passed to the fetcher's constructor.

## Properties

### cache?

> `optional` **cache?**: `boolean`

Defined in: [src/lib/Types.ts:6](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L6)

Whether or not to cache the acquired market data. Default is `true`.

***

### cacheTtl?

> `optional` **cacheTtl?**: `number`

Defined in: [src/lib/Types.ts:9](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L9)

Cache TTL in milliseconds. Default is 10 * 60 * 1000 (10 minutes).

***

### fetchInterval?

> `optional` **fetchInterval?**: `number`

Defined in: [src/lib/Types.ts:28](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L28)

Fetch interval (in milliseconds). 
The waiting period between the completion of one fetch (a call to `getPrice`) and the start of the next in a sequence of consecutive fetches. 
A jitter of approximately 20% is added to the specified interval. For example, if 500 is specified, the actual interval will be in the range of 400–600 milliseconds. 
The default value is 500.

***

### fetchMode?

> `optional` **fetchMode?**: [`FetchMode`](../type-aliases/FetchMode.md)

Defined in: [src/lib/Types.ts:20](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L20)

Fetch mode. 
If set to "parallel," data for multiple assets is fetched in parallel. 
If set to "sequential," data for multiple assets is fetched sequentially. 
The default is "parallel". 
Please specify "sequential" if the target API or similar service prohibits simultaneous access. 
In such cases, the value specified in the constructor takes precedence. 
The default is "parallel".

***

### lock?

> `optional` **lock?**: `boolean`

Defined in: [src/lib/Types.ts:31](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L31)

Whether to apply exclusive control to fetch operations. Defaults to `true`.

***

### lockTimeout?

> `optional` **lockTimeout?**: `number`

Defined in: [src/lib/Types.ts:34](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L34)

Maximum wait time to acquire a lock, in milliseconds. Default is 10,000 (10 seconds).

***

### lockTtl?

> `optional` **lockTtl?**: `number`

Defined in: [src/lib/Types.ts:41](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L41)

Time limit for lock operations (in milliseconds). 
An error occurs if the duration from acquiring the lock to releasing it exceeds this limit.
The default value is 10,000 (10 seconds).

***

### logger?

> `optional` **logger?**: [`LogProvider`](../type-aliases/LogProvider.md)

Defined in: [src/lib/Types.ts:44](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L44)

Logger. Defauls is DefaultLogger
