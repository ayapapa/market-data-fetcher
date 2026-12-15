[**@ayapapa-npm/market-data-fetcher**](../api.md)

***

[@ayapapa-npm/market-data-fetcher](../api.md) / Options

# Interface: Options

Defined in: [src/lib/Types.ts:128](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/Types.ts#L128)

指定銘柄の価格情報を取得する。

## Properties

### cacheExpiration?

> `optional` **cacheExpiration?**: `number`

Defined in: [src/lib/Types.ts:139](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/Types.ts#L139)

キャッシュ有効期間 in milliseconds。デフォルトは、10 * 60 * 1000(10分).

***

### lockTimeout?

> `optional` **lockTimeout?**: `number`

Defined in: [src/lib/Types.ts:144](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/Types.ts#L144)

ロック取得までの最大待ち時間 in milliseconds. デフォルトは、10000(10秒).

***

### lockTtl?

> `optional` **lockTtl?**: `number`

Defined in: [src/lib/Types.ts:151](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/Types.ts#L151)

ロック処理の時間制限 in milliseconds。
ロック取得後からリリースまでにこの時間を超えた場合はエラー
デフォルトは、10000(10秒).

***

### refreshCache?

> `optional` **refreshCache?**: `boolean`

Defined in: [src/lib/Types.ts:134](https://github.com/ayapapa/market-data-fetcher/blob/174a149e117b737aa5ebf89d6554ec76c9525595/src/lib/Types.ts#L134)

キャッシュ更新フラグ。
true の場合、有効なキャッシュであっても、強制的に更新する。
デフォルトは、false。
