[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MarketDataFetcherBase

# Abstract Class: MarketDataFetcherBase\<O\>

Defined in: [src/lib/MarketDataFetcherBase.ts:16](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketDataFetcherBase.ts#L16)

Base class for retrieving market information.
Handles information caching and mutual exclusion.

## Type Parameters

### O

`O` *extends* [`Options`](../interfaces/Options.md) = [`Options`](../interfaces/Options.md)

## Implements

- [`MarketDataFetcherInterface`](../interfaces/MarketDataFetcherInterface.md)

## Constructors

### Constructor

> `protected` **new MarketDataFetcherBase**\<`O`\>(`config`): `MarketDataFetcherBase`\<`O`\>

Defined in: [src/lib/MarketDataFetcherBase.ts:51](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketDataFetcherBase.ts#L51)

Constructor

#### Parameters

##### config

[`Config`](../interfaces/Config.md) & `object`

Configuration.

#### Returns

`MarketDataFetcherBase`\<`O`\>

## Accessors

### marketType

#### Get Signature

> **get** **marketType**(): [`MarketType`](../type-aliases/MarketType.md)

Defined in: [src/lib/MarketDataFetcherBase.ts:34](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketDataFetcherBase.ts#L34)

Get market type

##### Returns

[`MarketType`](../type-aliases/MarketType.md)

market type.

## Methods

### \_buildPrice()

> `abstract` `protected` **\_buildPrice**(`_response`, `_options`): `Promise`\<\{ `data`: [`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md); `isCached?`: `boolean`; \}\>

Defined in: [src/lib/MarketDataFetcherBase.ts:75](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketDataFetcherBase.ts#L75)

Analyze the response and generate price data. 
*One data entry is generated per response.

#### Parameters

##### \_response

[`FetchResponse`](../interfaces/FetchResponse.md)

##### \_options

`O`

#### Returns

`Promise`\<\{ `data`: [`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md); `isCached?`: `boolean`; \}\>

***

### \_buildPriceRequest()

> `abstract` `protected` **\_buildPriceRequest**(`ticker`, `_options`): [`FetchRequest`](../interfaces/FetchRequest.md) \| `null`

Defined in: [src/lib/MarketDataFetcherBase.ts:87](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketDataFetcherBase.ts#L87)

Generate a request to retrieve price information for a single code.

#### Parameters

##### ticker

`string`

##### \_options

`O`

#### Returns

[`FetchRequest`](../interfaces/FetchRequest.md) \| `null`

***

### \_getCache()

> `protected` **\_getCache**(`key`): `Promise`\<`Record`\<`string`, `unknown`\> \| `undefined`\>

Defined in: [src/lib/MarketDataFetcherBase.ts:100](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketDataFetcherBase.ts#L100)

Set (or update) cache information

#### Parameters

##### key

`string`

cache key.

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\> \| `undefined`\>

Cached data corresponding to `key`. If it does not exist, `undefined`.

***

### \_isValidTicker()

> `abstract` `protected` **\_isValidTicker**(`_ticker`): `boolean`

Defined in: [src/lib/MarketDataFetcherBase.ts:93](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketDataFetcherBase.ts#L93)

Check whether the ticker symbol is correct. If it is invalid, throw an error.

#### Parameters

##### \_ticker

`string`

#### Returns

`boolean`

***

### \_parseResponse()

> `protected` **\_parseResponse**(`response`, `options`): `Promise`\<\{ `data`: [`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md); `isCached?`: `boolean`; \}\>

Defined in: [src/lib/MarketDataFetcherBase.ts:111](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketDataFetcherBase.ts#L111)

Response parsing. 
A function designed to handle one stock per response. To support multiple stocks within a single response, override this class and implement the necessary logic.

#### Parameters

##### response

[`FetchResponse`](../interfaces/FetchResponse.md)

Fetch response.

##### options

[`InternalOptions`](../type-aliases/InternalOptions.md)\<`O`\>

Options.

#### Returns

`Promise`\<\{ `data`: [`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md); `isCached?`: `boolean`; \}\>

A promise that resolves to the fetched data and cache status.

***

### \_setCache()

> `protected` **\_setCache**(`key`, `data`, `options`): `Promise`\<`void`\>

Defined in: [src/lib/MarketDataFetcherBase.ts:143](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketDataFetcherBase.ts#L143)

Set (or update) cache information.

#### Parameters

##### key

`string`

Cache key.

##### data

`unknown`

Data to be cached.

##### options

`O`

Options.

#### Returns

`Promise`\<`void`\>

A `Promise` that resolves to `void`.

***

### getPrice()

> **getPrice**(`ticker`, `options?`): `Promise`\<[`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md) \| ([`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md))[]\>

Defined in: [src/lib/MarketDataFetcherBase.ts:66](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketDataFetcherBase.ts#L66)

Get price information.

#### Parameters

##### ticker

`string` \| `string`[]

A ticker symbol, or an array of ticker symbols.

##### options?

`O` = `...`

Options

#### Returns

`Promise`\<[`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md) \| ([`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md))[]\>

A 'Promise' that resolves to market data corresponding to ticker symbol(s), or to informations about data fetch error.

#### Implementation of

[`MarketDataFetcherInterface`](../interfaces/MarketDataFetcherInterface.md).[`getPrice`](../interfaces/MarketDataFetcherInterface.md#getprice)
