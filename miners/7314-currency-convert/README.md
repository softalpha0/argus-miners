# Argus Currency Converter (#7314)

Converts an amount between two currencies at the live mid-market rate (for example 100 US dollars into euros, pounds or yen), from Yahoo Finance and crossed through USD when neither side is USD, by Argus (the execution layer for AI trading agents). If Yahoo is down, open.er-api.com's daily reference rates are used instead, with confidence 0.9 and the source named. The amount defaults to 100. Unknown currency codes are refused with the reason, never guessed.

- **Intent:** `CURRENCY_EXCHANGE_CONVERT`
- **Registration:** `7314`, slug `argus-currency-convert`, approved (1 asked, 1 answered, 1 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7314>
- **Endpoint:** `GET /telegraph/miner/convert` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/convert?from_currency=USD&to_currency=EUR&amount=100>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-fx-convert.yaml>. Its sha256 is `3db233bfa4034146f7ae928a26ad732641b1d063c46a7760cd1f505a6def2311`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/marketQuotes.ts`](../../src/miners/marketQuotes.ts)
