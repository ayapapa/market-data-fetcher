[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MarketPrice

# Class: MarketPrice

Defined in: [src/lib/MarketPrice.ts:73](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L73)

銘柄の価格情報

## Extends

- `MarketData`

## Constructors

### Constructor

> **new MarketPrice**(`params`): `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:93](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L93)

Constructor

#### Parameters

##### params

[`MaketPriceParams`](../interfaces/MaketPriceParams.md)

Parameters.

#### Returns

`MarketPrice`

#### Overrides

`MarketData.constructor`

## Properties

### currency

> `readonly` **currency**: [`CurrencyType`](../type-aliases/CurrencyType.md) \| `undefined`

Defined in: [src/lib/MarketPrice.ts:34](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L34)

Currency for the price.

#### Inherited from

`MarketData.currency`

***

### diff

> `readonly` **diff**: `number`

Defined in: [src/lib/MarketPrice.ts:83](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L83)

Change from previous day.

***

### name

> `readonly` **name**: `string`

Defined in: [src/lib/MarketPrice.ts:32](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L32)

Name of the security corresponding to the ticker symbol.

#### Inherited from

`MarketData.name`

***

### origin?

> `readonly` `optional` **origin?**: `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:87](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L87)

Original information that is stored when a currency conversion is performed.

***

### preClose

> `readonly` **preClose**: `number`

Defined in: [src/lib/MarketPrice.ts:79](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L79)

Previous day's closing price.

***

### preCloseTime

> `readonly` **preCloseTime**: `number`

Defined in: [src/lib/MarketPrice.ts:81](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L81)

Date and time at which the previous day's closing price was established (UTC time in milliseconds).

***

### price

> `readonly` **price**: `number`

Defined in: [src/lib/MarketPrice.ts:75](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L75)

Current (or latest) price.

***

### rate

> `readonly` **rate**: `number`

Defined in: [src/lib/MarketPrice.ts:85](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L85)

Percentage change from previous day [%].

***

### ticker

> `readonly` **ticker**: `string`

Defined in: [src/lib/MarketPrice.ts:30](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L30)

Ticker symbol.

#### Inherited from

`MarketData.ticker`

***

### time

> `readonly` **time**: `number`

Defined in: [src/lib/MarketPrice.ts:77](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L77)

Date and time when the price was established (UTC time in milliseconds).

***

### version

> `readonly` **version**: `string` = `'0.1'`

Defined in: [src/lib/MarketPrice.ts:28](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L28)

version of this class.

#### Inherited from

`MarketData.version`

## Methods

### convertTo()

> **convertTo**(`targetCurrency`, `currentRate`, `preCloseRate?`): `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:113](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketPrice.ts#L113)

Generate the currency conversion result (and store it in `target`).

#### Parameters

##### targetCurrency

[`CurrencyType`](../type-aliases/CurrencyType.md)

The target currency (e.g., "JPY", "USD"). No error checking is performed.

##### currentRate

`number`

The current currency exchange rate. No error checking is performed.

##### preCloseRate?

`number`

The currency exchange rate at the previous day's close. If omitted, `currentRate` is used.

#### Returns

`MarketPrice`
