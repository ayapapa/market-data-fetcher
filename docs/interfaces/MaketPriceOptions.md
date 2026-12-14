[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MaketPriceOptions

# Interface: MaketPriceOptions

Defined in: [src/lib/MarketPrice.ts:62](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L62)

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

Defined in: [src/lib/MarketPrice.ts:6](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L6)

#### Inherited from

`MaketDataOptions.code`

***

### currency?

> `optional` **currency?**: [`CurrencyType`](../type-aliases/CurrencyType.md)

Defined in: [src/lib/MarketPrice.ts:8](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L8)

#### Inherited from

`MaketDataOptions.currency`

***

### diff?

> `optional` **diff?**: `number`

Defined in: [src/lib/MarketPrice.ts:81](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L81)

前日比
デフォルトは、前日終値と現在地から計算した値。

***

### name

> **name**: `string`

Defined in: [src/lib/MarketPrice.ts:7](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L7)

#### Inherited from

`MaketDataOptions.name`

***

### preClose?

> `optional` **preClose?**: `number`

Defined in: [src/lib/MarketPrice.ts:69](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L69)

前日終値
デフォルトは、priceと同値。

***

### preCloseTime?

> `optional` **preCloseTime?**: `number`

Defined in: [src/lib/MarketPrice.ts:76](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L76)

前日終値成立時間(UTC Time[milliSec])
デフォルトは、timeと同値

***

### price

> **price**: `number`

Defined in: [src/lib/MarketPrice.ts:64](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L64)

現在（または最新）値

***

### rate?

> `optional` **rate?**: `number`

Defined in: [src/lib/MarketPrice.ts:86](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L86)

前日比率[%] 
デフォルトは、前日終値と現在地から計算した値。

***

### time

> **time**: `number`

Defined in: [src/lib/MarketPrice.ts:71](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L71)

価格成立時間(UTC Time[milliSec])
