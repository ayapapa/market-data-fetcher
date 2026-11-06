[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MaketPriceOptions

# Interface: MaketPriceOptions

Defined in: [src/lib/MarketPrice.ts:61](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L61)

銘柄相場情報のオプション

## Param

**code**

銘柄コード

## Param

**name**

銘柄名

## Param

**price**

現在（または最新）価格

## Param

**time**

価格(price)成立時間(UTC Time[milliSec])

## Param

**currency**

通貨。"JPY", "USD"など。不明時はnull。

## Param

**preClose**

前日終値

## Param

**preCloseTime**

前日終値(preClose)成立時間(UTC Time[milliSec])

## Param

**diff**

前日比

## Param

**rate**

前日比率[%]

## Extends

- `MaketDataOptions`

## Properties

### code

> **code**: `string`

Defined in: [src/lib/MarketPrice.ts:6](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L6)

#### Inherited from

`MaketDataOptions.code`

***

### currency?

> `optional` **currency?**: [`CurrencyType`](../type-aliases/CurrencyType.md)

Defined in: [src/lib/MarketPrice.ts:8](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L8)

#### Inherited from

`MaketDataOptions.currency`

***

### diff?

> `optional` **diff?**: `number`

Defined in: [src/lib/MarketPrice.ts:71](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L71)

前日比

***

### name

> **name**: `string`

Defined in: [src/lib/MarketPrice.ts:7](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L7)

#### Inherited from

`MaketDataOptions.name`

***

### preClose?

> `optional` **preClose?**: `number`

Defined in: [src/lib/MarketPrice.ts:65](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L65)

前日終値

***

### preCloseTime?

> `optional` **preCloseTime?**: `number`

Defined in: [src/lib/MarketPrice.ts:69](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L69)

前日終値成立時間(UTC Time[milliSec])

***

### price

> **price**: `number`

Defined in: [src/lib/MarketPrice.ts:63](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L63)

現在（または最新）値

***

### rate?

> `optional` **rate?**: `number`

Defined in: [src/lib/MarketPrice.ts:73](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L73)

前日比率[%]

***

### time

> **time**: `number`

Defined in: [src/lib/MarketPrice.ts:67](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L67)

価格成立時間(UTC Time[milliSec])
