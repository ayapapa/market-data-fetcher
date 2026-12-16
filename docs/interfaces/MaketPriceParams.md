[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MaketPriceParams

# Interface: MaketPriceParams

Defined in: [src/lib/MarketPrice.ts:53](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L53)

Parameters passed to the constructor of `MarketPrice`.

## Extends

- [`MaketDataParams`](MaketDataParams.md)

## Properties

### currency?

> `optional` **currency?**: [`CurrencyType`](../type-aliases/CurrencyType.md)

Defined in: [src/lib/MarketPrice.ts:9](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L9)

#### Inherited from

[`MaketDataParams`](MaketDataParams.md).[`currency`](MaketDataParams.md#currency)

***

### diff?

> `optional` **diff?**: `number`

Defined in: [src/lib/MarketPrice.ts:63](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L63)

Change from previous day. Default is calculated based on the previous day's closing price and the current price.

***

### name

> **name**: `string`

Defined in: [src/lib/MarketPrice.ts:8](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L8)

#### Inherited from

[`MaketDataParams`](MaketDataParams.md).[`name`](MaketDataParams.md#name)

***

### preClose?

> `optional` **preClose?**: `number`

Defined in: [src/lib/MarketPrice.ts:57](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L57)

Previous day's closing price. Defaults to the same value as `price`.

***

### preCloseTime?

> `optional` **preCloseTime?**: `number`

Defined in: [src/lib/MarketPrice.ts:61](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L61)

Date and time at which the previous day's closing price was established (UTC time in milliseconds). Defaults to the same value as 'time'.

***

### price

> **price**: `number`

Defined in: [src/lib/MarketPrice.ts:55](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L55)

Current (or latest) price.

***

### rate?

> `optional` **rate?**: `number`

Defined in: [src/lib/MarketPrice.ts:65](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L65)

Percentage change from previous day [%]. Default is calculated based on the previous day's closing price and the current price.

***

### ticker

> **ticker**: `string`

Defined in: [src/lib/MarketPrice.ts:7](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L7)

#### Inherited from

[`MaketDataParams`](MaketDataParams.md).[`ticker`](MaketDataParams.md#ticker)

***

### time

> **time**: `number`

Defined in: [src/lib/MarketPrice.ts:59](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L59)

Date and time when the price was established (UTC time in milliseconds).
