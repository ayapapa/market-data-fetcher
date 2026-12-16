[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / Options

# Interface: Options

Defined in: [src/lib/Types.ts:109](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L109)

Options for fetching market price information.

## Extends

- `Pick`\<[`Config`](Config.md), `"cacheTtl"` \| `"lockTimeout"` \| `"lockTtl"`\>

## Properties

### cacheTtl?

> `optional` **cacheTtl?**: `number`

Defined in: [src/lib/Types.ts:9](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L9)

Cache TTL in milliseconds. Default is 10 * 60 * 1000 (10 minutes).

#### Inherited from

[`Config`](Config.md).[`cacheTtl`](Config.md#cachettl)

***

### lockTimeout?

> `optional` **lockTimeout?**: `number`

Defined in: [src/lib/Types.ts:34](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L34)

Maximum wait time to acquire a lock, in milliseconds. Default is 10,000 (10 seconds).

#### Inherited from

[`Config`](Config.md).[`lockTimeout`](Config.md#locktimeout)

***

### lockTtl?

> `optional` **lockTtl?**: `number`

Defined in: [src/lib/Types.ts:41](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L41)

Time limit for lock operations (in milliseconds). 
An error occurs if the duration from acquiring the lock to releasing it exceeds this limit.
The default value is 10,000 (10 seconds).

#### Inherited from

[`Config`](Config.md).[`lockTtl`](Config.md#lockttl)

***

### refreshCache?

> `optional` **refreshCache?**: `boolean`

Defined in: [src/lib/Types.ts:115](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/Types.ts#L115)

Cache refresh flag. 
If set to `true`, the cache is forced to update, even if it is currently valid. 
Defaults to `false`.
