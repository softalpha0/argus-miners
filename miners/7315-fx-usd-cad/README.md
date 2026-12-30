# Argus USD/CAD Rate (#7315)

The current USD/CAD mid-market exchange rate: how many Canadian dollars one US dollar buys, live from Yahoo Finance (CAD=X), by Argus (the execution layer for AI trading agents). If Yahoo is down, open.er-api.com's daily reference rate is used instead, with confidence 0.9 and the source named. Every answer also gives the inverse rate and the source URL.

- **Intent:** `FX_NOW_CAD`
- **Registration:** `7315`, slug `argus-fx-usd-cad`, approved (1 asked, 1 answered, 1 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7315>
- **Endpoint:** `GET /telegraph/miner/fx-rate` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/fx-rate?currency=CAD>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-fx-cad.yaml>. Its sha256 is `cfe899e00a732de9caaf6dc03491b8440cdf279e3292ca2bdfa8a1278c537aca`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/marketQuotes.ts`](../../src/miners/marketQuotes.ts)
