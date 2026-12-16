[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MarketPrice

# Class: MarketPrice

Defined in: [src/lib/MarketPrice.ts:71](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L71)

Price information for a security.

## Extends

- [`MarketData`](MarketData.md)

## Constructors

### Constructor

> **new MarketPrice**(`params`): `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:91](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L91)

Constructor

#### Parameters

##### params

[`MaketPriceParams`](../interfaces/MaketPriceParams.md)

Parameters.

#### Returns

`MarketPrice`

#### Overrides

[`MarketData`](MarketData.md).[`constructor`](MarketData.md#constructor)

## Properties

### currency

> `readonly` **currency**: [`CurrencyType`](../type-aliases/CurrencyType.md) \| `undefined`

Defined in: [src/lib/MarketPrice.ts:32](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L32)

Currency for the price.

#### Inherited from

[`MarketData`](MarketData.md).[`currency`](MarketData.md#currency)

***

### diff

> `readonly` **diff**: `number`

Defined in: [src/lib/MarketPrice.ts:81](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L81)

Change from previous day.

***

### name

> `readonly` **name**: `string`

Defined in: [src/lib/MarketPrice.ts:30](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L30)

Name of the security corresponding to the ticker symbol.

#### Inherited from

[`MarketData`](MarketData.md).[`name`](MarketData.md#name)

***

### origin?

> `readonly` `optional` **origin?**: `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:85](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L85)

Original information that is stored when a currency conversion is performed.

***

### preClose

> `readonly` **preClose**: `number`

Defined in: [src/lib/MarketPrice.ts:77](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L77)

Previous day's closing price.

***

### preCloseTime

> `readonly` **preCloseTime**: `number`

Defined in: [src/lib/MarketPrice.ts:79](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L79)

Date and time at which the previous day's closing price was established (UTC time in milliseconds).

***

### price

> `readonly` **price**: `number`

Defined in: [src/lib/MarketPrice.ts:73](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L73)

Current (or latest) price.

***

### rate

> `readonly` **rate**: `number`

Defined in: [src/lib/MarketPrice.ts:83](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L83)

Percentage change from previous day [%].

***

### ticker

> `readonly` **ticker**: `string`

Defined in: [src/lib/MarketPrice.ts:28](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L28)

Ticker symbol.

#### Inherited from

[`MarketData`](MarketData.md).[`ticker`](MarketData.md#ticker)

***

### time

> `readonly` **time**: `number`

Defined in: [src/lib/MarketPrice.ts:75](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L75)

Date and time when the price was established (UTC time in milliseconds).

***

### version

> `readonly` **version**: `string` = `'0.1'`

Defined in: [src/lib/MarketPrice.ts:26](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L26)

version of this class.

#### Inherited from

[`MarketData`](MarketData.md).[`version`](MarketData.md#version)

## Methods

### convertTo()

> **convertTo**(`targetCurrency`, `currentRate`, `preCloseRate?`): `MarketPrice`

Defined in: [src/lib/MarketPrice.ts:112](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketPrice.ts#L112)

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

Instance of `MarketPrice`.
