# Argus Crypto Spot Price (#7316)

The current price in US dollars of a crypto token (BTC, ETH, SOL, BNB, XRP and others), live from Yahoo Finance, by Argus (the execution layer for AI trading agents). If Yahoo is down, CoinPaprika's USD price is used instead, with confidence 0.9 and the source named. A symbol outside the top 300 tokens is refused with the reason, never guessed.

- **Intent:** `CRYPTO_PRICE_USD`
- **Registration:** `7316`, slug `argus-crypto-spot`, approved (2 asked, 2 answered, 2 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7316>
- **Endpoint:** `GET /telegraph/miner/crypto-price` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/crypto-price?symbol=BTC>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-crypto-price.yaml>. Its sha256 is `56f88c7bd9bbcfdc56aa2857d8928007eeeb9047bcae6380c3317482a73c586d`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/publicIntel.ts`](../../src/miners/publicIntel.ts)
