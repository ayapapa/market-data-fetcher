[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MarketDataFetcherBase

# Abstract Class: MarketDataFetcherBase\<O\>

Defined in: [src/lib/MarketDataFetcherBase.ts:16](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketDataFetcherBase.ts#L16)

市場情報取得基本クラス。
情報のキャッシュと排他制御を行う。

## Type Parameters

### O

`O` *extends* [`Options`](../interfaces/Options.md) = [`Options`](../interfaces/Options.md)

## Implements

- [`MarketDataFetcherInterface`](../interfaces/MarketDataFetcherInterface.md)

## Constructors

### Constructor

> `protected` **new MarketDataFetcherBase**\<`O`\>(`config`): `MarketDataFetcherBase`\<`O`\>

Defined in: [src/lib/MarketDataFetcherBase.ts:50](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketDataFetcherBase.ts#L50)

コンストラクタ

#### Parameters

##### config

[`Config`](../interfaces/Config.md) & `object`

#### Returns

`MarketDataFetcherBase`\<`O`\>

## Accessors

### marketType

#### Get Signature

> **get** **marketType**(): [`MarketType`](../type-aliases/MarketType.md)

Defined in: [src/lib/MarketDataFetcherBase.ts:34](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketDataFetcherBase.ts#L34)

市場種別

##### Returns

[`MarketType`](../type-aliases/MarketType.md)

## Methods

### \_buildPriceRequest()

> `abstract` `protected` **\_buildPriceRequest**(`ticker`, `_options`): [`FetchRequest`](../interfaces/FetchRequest.md) \| `null`

Defined in: [src/lib/MarketDataFetcherBase.ts:88](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketDataFetcherBase.ts#L88)

一つのコードに対する価格情報取得リクエストを生成する

#### Parameters

##### ticker

`string`

##### \_options

`O`

#### Returns

[`FetchRequest`](../interfaces/FetchRequest.md) \| `null`

***

### \_parseResponse()

> `protected` **\_parseResponse**(`response`, `options`): `Promise`\<\[[`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md), `boolean`\]\>

Defined in: [src/lib/MarketDataFetcherBase.ts:109](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketDataFetcherBase.ts#L109)

レスポンス解析。
1レスポンス1銘柄に対応した関数。1レスポンスで複数銘柄に対応するには、本クラスをオーバーライドして実装する。

#### Parameters

##### response

[`FetchResponse`](../interfaces/FetchResponse.md)

##### options

[`InternalOptions`](../type-aliases/InternalOptions.md)\<`O`\>

#### Returns

`Promise`\<\[[`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md), `boolean`\]\>

***

### getPrice()

> **getPrice**(`ticker`, `options?`): `Promise`\<[`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md) \| ([`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md))[]\>

Defined in: [src/lib/MarketDataFetcherBase.ts:67](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketDataFetcherBase.ts#L67)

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

#### Implementation of

[`MarketDataFetcherInterface`](../interfaces/MarketDataFetcherInterface.md).[`getPrice`](../interfaces/MarketDataFetcherInterface.md#getprice)
