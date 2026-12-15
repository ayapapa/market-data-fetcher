[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MarketClassification

# Variable: MarketClassification

> `const` **MarketClassification**: `object`

Defined in: [src/lib/MarketClassification.ts:72](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/MarketClassification.ts#L72)

A class for identifying ticker symbols and similar identifiers. 
It identifies Japanese stocks/ETFs, Japanese investment trusts, U.S. stocks/ETFs, etc.
Note that this is based on the rules in effect as of March 2026,
and that some identifiers may remain unassigned even if they conform to these rules.
> **Note:**
> Please also refer to the notes for each check function (isXXXX).

## Type Declaration

### classify()

> **classify**(`ticker`): [`MarketType`](../type-aliases/MarketType.md) \| `undefined`

Classify codes for assets such as stocks, currencies, and investment trusts.

#### Parameters

##### ticker

`string`

Ticker symbol.

#### Returns

[`MarketType`](../type-aliases/MarketType.md) \| `undefined`

The `MarketType` corresponding to the `ticker`, or `undefined` if it cannot be determined. 
> **Note:**
> The order of evaluation is: 'CRYPTO', 'METAL', 'JPFUND', 'JPSTOCK', 'USSTOCK', 'CURRENCY'.

### isCrypto()

> **isCrypto**(`ticker`): `boolean`

仮想通貨ティッカーシンボルかどうかを判定する

#### Parameters

##### ticker

`string`

Ticker symbol.
> **Note:**
> 対象tickerを追加したい場合は、`CryptoTickerMap`を拡張してください。

#### Returns

`boolean`

### isCurrency()

> **isCurrency**(`ticker`): `boolean`

通貨ペアシンボルかどうかを判定する

#### Parameters

##### ticker

`string`

Ticker symbol.
> **Note:**
> 対象tickerを追加したい場合は、`CurrencyPairMap`を拡張してください。

#### Returns

`boolean`

### isJpFund()

> **isJpFund**(`ticker`): `boolean`

日本投信協会コードであるかを判定する

#### Parameters

##### ticker

`string`

Ticker symbol.
> **Note:**
> 2026年7月時点の日本投信協会コード付与ルールに基づいています。

#### Returns

`boolean`

### isJpStock()

> **isJpStock**(`ticker`): `boolean`

日本の株・ETF・ETN・REITの銘柄コードであるかを判定する

#### Parameters

##### ticker

`string`

Ticker symbol.
> **Note:**
> 2026年7月時点の日本株銘柄コード付与ルールに基づいています。

#### Returns

`boolean`

### isMetal()

> **isMetal**(`ticker`): `boolean`

メタルシンボルかどうかを判定する

#### Parameters

##### ticker

`string`

Ticker symbol.
> **Note:**
> 対象tickerを追加したい場合は、`MetalTickerMap`を拡張してください。

#### Returns

`boolean`

### isUsStock()

> **isUsStock**(`ticker`): `boolean`

米の株・ETF・ETN・REITのティッカーシンボルであるかを判定する

#### Parameters

##### ticker

`string`

Ticker symbol.
> **Note:**
> 2026年7月時点の米株ティッカーシンボル付与ルールに基づいています。

#### Returns

`boolean`
