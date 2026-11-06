[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MarketPrice

# Class: MarketPrice

Defined in: [src/lib/MarketPrice.ts:79](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L79)

銘柄の価格情報

## Extends

- `MarketData`

## Constructors

### Constructor

> **new MarketPrice**(`options`): `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:91](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L91)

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

Defined in: [src/lib/MarketPrice.ts:27](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L27)

#### Inherited from

`MarketData.code`

***

### currency

> `readonly` **currency**: [`CurrencyType`](../type-aliases/CurrencyType.md) \| `undefined`

Defined in: [src/lib/MarketPrice.ts:29](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L29)

#### Inherited from

`MarketData.currency`

***

### diff

> `readonly` **diff**: `number`

Defined in: [src/lib/MarketPrice.ts:84](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L84)

***

### name

> `readonly` **name**: `string`

Defined in: [src/lib/MarketPrice.ts:28](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L28)

#### Inherited from

`MarketData.name`

***

### origin?

> `readonly` `optional` **origin?**: `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:86](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L86)

***

### preClose

> `readonly` **preClose**: `number`

Defined in: [src/lib/MarketPrice.ts:82](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L82)

***

### preCloseTime

> `readonly` **preCloseTime**: `number`

Defined in: [src/lib/MarketPrice.ts:83](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L83)

***

### price

> `readonly` **price**: `number`

Defined in: [src/lib/MarketPrice.ts:80](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L80)

***

### rate

> `readonly` **rate**: `number`

Defined in: [src/lib/MarketPrice.ts:85](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L85)

***

### time

> `readonly` **time**: `number`

Defined in: [src/lib/MarketPrice.ts:81](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L81)

***

### version

> `readonly` **version**: `string` = `'0.1'`

Defined in: [src/lib/MarketPrice.ts:26](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L26)

#### Inherited from

`MarketData.version`

## Methods

### convertTo()

> **convertTo**(`targetCurrency`, `currentRate`, `preCloseRate`): `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:109](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L109)

通貨換算結果を生成（targetに格納）する。

#### Parameters

##### targetCurrency

[`CurrencyType`](../type-aliases/CurrencyType.md)

換算先通貨種別。"JPY", "USD"など。エラーチェックは行わない

##### currentRate

`number`

現在の通貨レート。エラーチェックは行わない

##### preCloseRate

`number`

前日終値時点の通貨レート。省略時は、currentRateを利用

#### Returns

`MarketPrice`

***

### fromObject()

> `static` **fromObject**(`obj`): `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:123](https://github.com/ayapapa/market-data-fetcher/blob/dda17c28f9529e28c6daf6c1fbc42d0113de9003/src/lib/MarketPrice.ts#L123)

オブジェクトからインスタンスを生成するファクトリー

#### Parameters

##### obj

`Record`\<`string`, `unknown`\>

#### Returns

`MarketPrice`

#### Overrides

`MarketData.fromObject`
