[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MarketPrice

# Class: MarketPrice

Defined in: [src/lib/MarketPrice.ts:92](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L92)

銘柄の価格情報

## Extends

- `MarketData`

## Constructors

### Constructor

> **new MarketPrice**(`options`): `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:104](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L104)

コンストラクタ―

#### Parameters

##### options

[`MaketPriceOptions`](../interfaces/MaketPriceOptions.md)

#### Returns

`MarketPrice`

#### Overrides

`MarketData.constructor`

## Properties

### code

> `readonly` **code**: `string`

Defined in: [src/lib/MarketPrice.ts:28](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L28)

#### Inherited from

`MarketData.code`

***

### currency

> `readonly` **currency**: [`CurrencyType`](../type-aliases/CurrencyType.md) \| `undefined`

Defined in: [src/lib/MarketPrice.ts:30](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L30)

#### Inherited from

`MarketData.currency`

***

### diff

> `readonly` **diff**: `number`

Defined in: [src/lib/MarketPrice.ts:97](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L97)

***

### name

> `readonly` **name**: `string`

Defined in: [src/lib/MarketPrice.ts:29](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L29)

#### Inherited from

`MarketData.name`

***

### origin?

> `readonly` `optional` **origin?**: `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:99](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L99)

***

### preClose

> `readonly` **preClose**: `number`

Defined in: [src/lib/MarketPrice.ts:95](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L95)

***

### preCloseTime

> `readonly` **preCloseTime**: `number`

Defined in: [src/lib/MarketPrice.ts:96](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L96)

***

### price

> `readonly` **price**: `number`

Defined in: [src/lib/MarketPrice.ts:93](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L93)

***

### rate

> `readonly` **rate**: `number`

Defined in: [src/lib/MarketPrice.ts:98](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L98)

***

### time

> `readonly` **time**: `number`

Defined in: [src/lib/MarketPrice.ts:94](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L94)

***

### version

> `readonly` **version**: `string` = `'0.1'`

Defined in: [src/lib/MarketPrice.ts:27](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L27)

#### Inherited from

`MarketData.version`

## Methods

### convertTo()

> **convertTo**(`targetCurrency`, `currentRate`, `preCloseRate?`): `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:124](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L124)

通貨換算結果を生成（targetに格納）する。

#### Parameters

##### targetCurrency

[`CurrencyType`](../type-aliases/CurrencyType.md)

換算先通貨種別。"JPY", "USD"など。エラーチェックは行わない

##### currentRate

`number`

現在の通貨レート。エラーチェックは行わない

##### preCloseRate?

`number`

前日終値時点の通貨レート。省略時は、currentRateを利用

#### Returns

`MarketPrice`

***

### fromObject()

> `static` **fromObject**(`obj`): `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:138](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketPrice.ts#L138)

オブジェクトからインスタンスを生成するファクトリー

#### Parameters

##### obj

`Record`\<`string`, `unknown`\>

#### Returns

`MarketPrice`

#### Overrides

`MarketData.fromObject`
