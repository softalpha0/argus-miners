# Argus USD/EUR Rate (#7312)

The current USD/EUR mid-market exchange rate: how many euros one US dollar buys, live from Yahoo Finance (EUR=X), by Argus (the execution layer for AI trading agents). If Yahoo is down, open.er-api.com's daily reference rate is used instead, with confidence 0.9 and the source named. Every answer also gives the inverse rate and the source URL.

- **Intent:** `FX_NOW_EUR`
- **Registration:** `7312`, slug `argus-fx-usd-eur`, approved (1 asked, 1 answered, 1 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7312>
- **Endpoint:** `GET /telegraph/miner/fx-rate` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/fx-rate?currency=EUR>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-fx-eur.yaml>. Its sha256 is `c9b1781f63e65a7033320f80ef612e8716133b386b19098b620fd10622dc170a`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/marketQuotes.ts`](../../src/miners/marketQuotes.ts)
