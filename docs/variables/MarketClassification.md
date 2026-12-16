[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / MarketClassification

# Variable: MarketClassification

> `const` **MarketClassification**: `object`

Defined in: [src/lib/MarketClassification.ts:72](https://github.com/ayapapa/market-data-fetcher/blob/08bfeafcb839249d5ddefba91dd22310fba4f11b/src/lib/MarketClassification.ts#L72)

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

Determines whether a given string is a cryptocurrency ticker symbol.

#### Parameters

##### ticker

`string`

Ticker symbol.

#### Returns

`boolean`

'true' if `ticker' is crypto currency ticker symbol.
> **Note:**
> To add more ticker symbols, please extend `CryptoTickerMap`.

### isCurrency()

> **isCurrency**(`ticker`): `boolean`

Determine whether the input is a currency pair symbol.

#### Parameters

##### ticker

`string`

Ticker symbol.

#### Returns

`boolean`

'true' if `ticker' is currency-pair ticker symbol.
> **Note:**
> To add a new ticker, please extend `CurrencyPairMap`.

### isJpFund()

> **isJpFund**(`ticker`): `boolean`

Determine whether the input is a Japan Investment Trusts Association (JITA) code.

#### Parameters

##### ticker

`string`

Ticker symbol.

#### Returns

`boolean`

'true' if `ticker' is JITA code.
> **Note:**
> Based on the rules for assigning Japan Investment Trusts Association (JITA) codes as of July 2026.

### isJpStock()

> **isJpStock**(`ticker`): `boolean`

Determines whether the input is a ticker symbol for a Japanese stock, ETF, ETN, or REIT.

#### Parameters

##### ticker

`string`

Ticker symbol.

#### Returns

`boolean`

'true' if `ticker' is JP stock ticker symbol.
> **Note:**
> Based on the rules for assigning ticker symbols to Japanese stocks as of July 2026.

### isMetal()

> **isMetal**(`ticker`): `boolean`

Determine whether it is a metal symbol.

#### Parameters

##### ticker

`string`

Ticker symbol.

#### Returns

`boolean`

'true' if `ticker' is metal ticker symbol.
> **Note:**
> To add a ticker, please extend `MetalTickerMap`.

### isUsStock()

> **isUsStock**(`ticker`): `boolean`

Determines whether the input is a ticker symbol for a U.S. stock, ETF, ETN, or REIT.

#### Parameters

##### ticker

`string`

Ticker symbol.

#### Returns

`boolean`

'true' if `ticker' is US stock ticker symbol.
> **Note:**
> Based on the rules for assigning ticker symbols to U.S. stocks as of July 2026.
