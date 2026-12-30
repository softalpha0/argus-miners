# Argus US Stock Price (#7311)

The current share price in US dollars of a US-listed stock (AAPL, MSFT, GOOGL, AMZN, NVDA...), the last regular-session price from Yahoo Finance, by Argus (the execution layer for AI trading agents). NASDAQ:AAPL and BRK.B style tickers are accepted. Every answer gives the exchange, the market time and the source URL. A ticker that doesn't exist, or isn't quoted in US dollars, is refused with the reason, never guessed.

- **Intent:** `STOCK_PRICE_US_EQUITY`
- **Registration:** `7311`, slug `argus-us-stock-price`, approved (2 asked, 2 answered, 2 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7311>
- **Endpoint:** `GET /telegraph/miner/us-stock-price` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/us-stock-price?ticker=AAPL>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-us-stock-price.yaml>. Its sha256 is `fc251668927b4147248a4581b3722f681285015654aa654040c0594b1276312d`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/marketQuotes.ts`](../../src/miners/marketQuotes.ts)
