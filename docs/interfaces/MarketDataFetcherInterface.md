[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MarketDataFetcherInterface

# Interface: MarketDataFetcherInterface

Defined in: [src/lib/MarketDataFetcherInterface.ts:8](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketDataFetcherInterface.ts#L8)

マーケット情報取得インターフェイス

## Methods

### getPrice()

> **getPrice**(`code`, `options?`): `Promise`\<[`MarketDataError`](../classes/MarketDataError.md) \| [`MarketPrice`](../classes/MarketPrice.md) \| ([`MarketDataError`](../classes/MarketDataError.md) \| [`MarketPrice`](../classes/MarketPrice.md))[]\>

Defined in: [src/lib/MarketDataFetcherInterface.ts:15](https://github.com/ayapapa/market-data-fetcher/blob/235c8046b358a3326645e70113645e6307b0c01c/src/lib/MarketDataFetcherInterface.ts#L15)

指定銘柄の価格情報を取得する。

#### Parameters

##### code

`string` \| `string`[]

銘柄コード、または、銘柄コード配列。

##### options?

[`Options`](Options.md)

オプション。

#### Returns

`Promise`\<[`MarketDataError`](../classes/MarketDataError.md) \| [`MarketPrice`](../classes/MarketPrice.md) \| ([`MarketDataError`](../classes/MarketDataError.md) \| [`MarketPrice`](../classes/MarketPrice.md))[]\>
