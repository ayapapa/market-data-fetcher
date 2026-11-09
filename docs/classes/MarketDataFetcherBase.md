[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MarketDataFetcherBase

# Abstract Class: MarketDataFetcherBase\<O\>

Defined in: [src/lib/MarketDataFetcherBase.ts:15](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/MarketDataFetcherBase.ts#L15)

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

Defined in: [src/lib/MarketDataFetcherBase.ts:49](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/MarketDataFetcherBase.ts#L49)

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

Defined in: [src/lib/MarketDataFetcherBase.ts:33](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/MarketDataFetcherBase.ts#L33)

市場種別

##### Returns

[`MarketType`](../type-aliases/MarketType.md)

## Methods

### \_buildPriceRequest()

> `abstract` `protected` **\_buildPriceRequest**(`code`, `_options`): [`FetchRequest`](../interfaces/FetchRequest.md) \| `null`

Defined in: [src/lib/MarketDataFetcherBase.ts:87](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/MarketDataFetcherBase.ts#L87)

一つのコードに対する価格情報取得リクエストを生成する

#### Parameters

##### code

`string`

##### \_options

`O`

#### Returns

[`FetchRequest`](../interfaces/FetchRequest.md) \| `null`

***

### \_parseResponse()

> `protected` **\_parseResponse**(`response`, `options`): `Promise`\<\[[`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md), `boolean`\]\>

Defined in: [src/lib/MarketDataFetcherBase.ts:100](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/MarketDataFetcherBase.ts#L100)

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

> **getPrice**(`code`, `options?`): `Promise`\<[`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md) \| ([`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md))[]\>

Defined in: [src/lib/MarketDataFetcherBase.ts:66](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/MarketDataFetcherBase.ts#L66)

Get price information.

#### Parameters

##### code

`string` \| `string`[]

A ticker symbol, or an array of ticker symbols.

##### options?

`O` = `...`

Options

#### Returns

`Promise`\<[`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md) \| ([`MarketDataError`](MarketDataError.md) \| [`MarketPrice`](MarketPrice.md))[]\>

#### Implementation of

[`MarketDataFetcherInterface`](../interfaces/MarketDataFetcherInterface.md).[`getPrice`](../interfaces/MarketDataFetcherInterface.md#getprice)
