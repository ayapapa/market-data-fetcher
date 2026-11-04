# market-data-fetcher
This is a library that defines an abstract class for fetching market data, along with related classes, interfaces, and more.


## Overview

This library includes abstract class definitions for retrieving market data, definitions for market data types, and objects for identifying market categories based on ticker symbols. It also offers various options, such as the ability to specify an external logger, configure mutual exclusion (locking) mechanisms, and set up caching.

For example, if you use this library to implement a feature for retrieving market data from an API service you subscribe to, you can take advantage of the following benefits. You simply need to extend the library’s abstract classes and implement its interfaces, and then define the necessary methods—such as those for fetching prices or constructing price information from API responses.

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
