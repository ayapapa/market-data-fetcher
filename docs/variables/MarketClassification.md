[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MarketClassification

# Variable: MarketClassification

> `const` **MarketClassification**: `object`

Defined in: [src/lib/MarketClassification.ts:67](https://github.com/ayapapa/market-data-fetcher/blob/ec7130d288f9a58612c6cc4a85390cf06700133e/src/lib/MarketClassification.ts#L67)

銘柄コード等を判定するクラス
日本株・ETF、日本投信、米株・ETFなどを判定する。
現状(2026/03時点)の規定に基づくものであり、
規定に従っていても未割当の場合があることに注意。

## Type Declaration

### classify()

> **classify**(`code`): [`MarketType`](../type-aliases/MarketType.md) \| `undefined`

株式・通貨・投信などのコードを分類する

#### Parameters

##### code

`string`

銘柄コード・シンボル

#### Returns

[`MarketType`](../type-aliases/MarketType.md) \| `undefined`

"CRYPTO", "JPFUND", "JPSTOCK", "USSTOCK", "CURRENCY" のいずれか、判別できない場合は null

### isCrypto()

> **isCrypto**(`code`): `boolean`

仮想通貨ティッカーシンボルかどうかを判定する

#### Parameters

##### code

`string`

#### Returns

`boolean`

### isCurrency()

> **isCurrency**(`code`): `boolean`

通貨ペアシンボルかどうかを判定する

#### Parameters

##### code

`string`

#### Returns

`boolean`

### isJpFund()

> **isJpFund**(`code`): `boolean`

日本投信協会コードであるかを判定する

#### Parameters

##### code

`string`

#### Returns

`boolean`

### isJpStock()

> **isJpStock**(`code`): `boolean`

日本の株・ETF・ETN・REITの銘柄コードであるかを判定する

#### Parameters

##### code

`string`

#### Returns

`boolean`

### isMetal()

> **isMetal**(`code`): `boolean`

メタルシンボルかどうかを判定する

#### Parameters

##### code

`string`

#### Returns

`boolean`

### isUsStock()

> **isUsStock**(`code`): `boolean`

米の株・ETF・ETN・REITのティッカーシンボルであるかを判定する

#### Parameters

##### code

`string`

#### Returns

`boolean`
