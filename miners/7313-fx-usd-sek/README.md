# Argus USD/SEK Rate (#7313)

The current USD/SEK mid-market exchange rate: how many Swedish kronor one US dollar buys, live from Yahoo Finance (SEK=X), by Argus (the execution layer for AI trading agents). If Yahoo is down, open.er-api.com's daily reference rate is used instead, with confidence 0.9 and the source named. Every answer also gives the inverse rate and the source URL.

- **Intent:** `FX_NOW_SEK`
- **Registration:** `7313`, slug `argus-fx-usd-sek`, approved (1 asked, 1 answered, 1 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7313>
- **Endpoint:** `GET /telegraph/miner/fx-rate` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/fx-rate?currency=EUR>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-fx-sek.yaml>. Its sha256 is `25436075b9cddc6a6f06212cf91877875725599abe3581566fa44282a014b805`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/marketQuotes.ts`](../../src/miners/marketQuotes.ts)
