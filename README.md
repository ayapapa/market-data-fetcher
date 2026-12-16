[![CI](https://github.com/ayapapa/market-data-fetcher/actions/workflows/ci.yml/badge.svg)](https://github.com/ayapapa/market-data-fetcher/actions/workflows/ci.yml)
![Coverage](https://raw.githubusercontent.com/ayapapa/market-data-fetcher/main/badges/coverage-total.svg)
![Branches](https://raw.githubusercontent.com/ayapapa/market-data-fetcher/main/badges/coverage-branches.svg)
![Functions](https://raw.githubusercontent.com/ayapapa/market-data-fetcher/main/badges/coverage-functions.svg)
![Lines](https://raw.githubusercontent.com/ayapapa/market-data-fetcher/main/badges/coverage-lines.svg)
![Statements](https://raw.githubusercontent.com/ayapapa/market-data-fetcher/main/badges/coverage-statements.svg)

# market-data-fetcher
This is a library that defines an abstract class for fetching market data, along with related classes, interfaces, and more.


## Overview

This library includes abstract class definitions for retrieving market data, definitions for market data types, and objects for identifying market categories based on ticker symbols. It also offers various options, such as the ability to specify an external logger, configure mutual exclusion (locking) mechanisms, and set up caching.

For example, if you use this library to implement a feature for retrieving market data from an API service you subscribe to, you can take advantage of the following benefits. 
You simply need to inherit from the library's abstract class and define the necessary methods, such as those for generating API requests and constructing price information from API responses.

Key features include:
- Exclusive control via file locking.
This serializes data-fetching requests from multiple concurrent processes, helping to alleviate server congestion.

- Market data caching using file-based storage.
This allows previously retrieved market data to be reused from local storage. You can also configure an expiration time for the cached data.

- A feature for fetching data for multiple symbols simultaneously (in parallel).
This is useful when you need to retrieve price information for several symbols at once.
However, for websites that are sensitive to parallel requests, an option is provided to disable this feature; in such cases, the data for multiple symbols will be fetched sequentially.


Currently, the system only handles price-related market data, which includes items such as ticker symbols, security names, current prices, previous day's closing prices, and daily price changes.

We also considered implementing support for retrieving candlestick data, but that has been put on hold for the time being.

## Installation
```bash
npm install @ayapapa-npm/market-data-fetcher
```

## API Reference
[API document](https://github.com/ayapapa/market-data-fetcher/blob/main/docs/api.md)
