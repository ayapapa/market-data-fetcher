[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MarketData

# Class: MarketData

Defined in: [src/lib/MarketPrice.ts:13](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketPrice.ts#L13)

Base class for market data.

## Extended by

- [`MarketPrice`](MarketPrice.md)

## Constructors

### Constructor

> `protected` **new MarketData**(`params`): `MarketData`

Defined in: [src/lib/MarketPrice.ts:38](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketPrice.ts#L38)

Constructor.

#### Parameters

##### params

[`MaketDataParams`](../interfaces/MaketDataParams.md)

Parameter.

#### Returns

`MarketData`

## Properties

### currency

> `readonly` **currency**: [`CurrencyType`](../type-aliases/CurrencyType.md) \| `undefined`

Defined in: [src/lib/MarketPrice.ts:32](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketPrice.ts#L32)

Currency for the price.

***

### name

> `readonly` **name**: `string`

Defined in: [src/lib/MarketPrice.ts:30](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketPrice.ts#L30)

Name of the security corresponding to the ticker symbol.

***

### ticker

> `readonly` **ticker**: `string`

Defined in: [src/lib/MarketPrice.ts:28](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketPrice.ts#L28)

Ticker symbol.

***

### version

> `readonly` **version**: `string` = `'0.1'`

Defined in: [src/lib/MarketPrice.ts:26](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketPrice.ts#L26)

version of this class.
