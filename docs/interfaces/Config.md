[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / Config

# Interface: Config

Defined in: [src/lib/Types.ts:4](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/Types.ts#L4)

Configuration passed to the fetcher's constructor.

## Properties

### cache?

> `optional` **cache?**: `boolean`

Defined in: [src/lib/Types.ts:9](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/Types.ts#L9)

取得した市場データをキャッシュするか否か
デフォルトは、`true`.

***

### cacheExpiration?

> `optional` **cacheExpiration?**: `number`

Defined in: [src/lib/Types.ts:14](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/Types.ts#L14)

キャッシュ有効期間 in milliseconds。デフォルトは、10 * 60 * 1000(10分).

***

### fetchInterval?

> `optional` **fetchInterval?**: `number`

Defined in: [src/lib/Types.ts:33](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/Types.ts#L33)

フェッチ間隔（ミリ秒）。
連続フェッチ(連続するgetPriceの呼び出し)において、フェッチ完了後の次のフェッチ開始までの待機時間。
指定間隔に対して、20%程度のジッターを加えて待機する。したがって、500を指定した場合は、実際には400-600ミリ秒程度となる。
デフォルトは、500。

***

### fetchMode?

> `optional` **fetchMode?**: [`FetchMode`](../type-aliases/FetchMode.md)

Defined in: [src/lib/Types.ts:25](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/Types.ts#L25)

フェッチモード。
"parallel" の場合、複数銘柄のフェッチを並列で行う。
"sequential" の場合、複数銘柄のフェッチを順次行う。
デフォルトは、"parallel"。
ただし、フェッチ対象のAPI等が同時アクセスを禁止している場合は、"sequential" を指定する。
その場合、コンストラクタで指定された値が優先される。
デフォルトは、"parallel"。

***

### lock?

> `optional` **lock?**: `boolean`

Defined in: [src/lib/Types.ts:39](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/Types.ts#L39)

フェッチ処理を排他制御するか否か
デフォルトは、`true`.

***

### lockTimeout?

> `optional` **lockTimeout?**: `number`

Defined in: [src/lib/Types.ts:44](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/Types.ts#L44)

ロック取得までの最大待ち時間 in milliseconds. デフォルトは、10000(10秒).

***

### lockTtl?

> `optional` **lockTtl?**: `number`

Defined in: [src/lib/Types.ts:51](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/Types.ts#L51)

ロック処理の時間制限 in milliseconds。
ロック取得後からリリースまでにこの時間を超えた場合はエラー
デフォルトは、10000(10秒).

***

### logger?

> `optional` **logger?**: [`LogProvider`](../type-aliases/LogProvider.md)

Defined in: [src/lib/Types.ts:56](https://github.com/ayapapa/market-data-fetcher/blob/9febebfa6f371b32deabcda431afa4e53ab9e5a5/src/lib/Types.ts#L56)

Logger
