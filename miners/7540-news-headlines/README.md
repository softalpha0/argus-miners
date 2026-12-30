# Argus News Headlines (#7540)

Current news headlines for a topic or region from Google News: up to ten headlines from the last 24 hours (or 7 days if news is thin), newest first, each with its publisher, date and link,.

- **Intent:** `NEWS_HEADLINES_GENERAL`
- **Registration:** `7540`, slug `argus-news-headlines`, approved (4 asked, 3 answered, 3 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7540>
- **Endpoint:** `GET /telegraph/miner/headlines` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/headlines?topic=bitcoin>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-headlines.yaml>. Its sha256 is `7ff018b44bbc1c89814bfaceafdcc24d4c9238f18efcb8685924afafe04dc1f7`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/businessData.ts`](../../src/miners/businessData.ts)
