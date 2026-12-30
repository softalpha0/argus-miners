# Argus ASX Share Price (#7308)

The current share price of an ASX-listed security in Australian dollars: the last traded price from the ASX's own quote service (the one behind asx.com.au), delayed about 20 minutes, by Argus (the execution layer for AI trading agents). If the ASX quote is down, Yahoo Finance's quote for CODE.AX is used instead, with confidence 0.9 and the source named. Every answer gives the source URL, bid and ask, and the time it was fetched. An unknown code is refused with the reason, never guessed. ASX market data is used with the Telegraph team's go-ahead (Discord, 22 Dec 2026).

- **Intent:** `STOCK_PRICE_ASX_EQUITY`
- **Registration:** `7308`, slug `argus-asx-share-price`, approved (4 asked, 4 answered, 4 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7308>
- **Endpoint:** `GET /telegraph/miner/asx-price` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/asx-price?ticker=BHP>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-asx-price.yaml>. Its sha256 is `ca4d9b63bb55f874d9c859bea79bd97afdf303e862bcb3806720e5d9946df100`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/asxPrice.ts`](../../src/miners/asxPrice.ts)
