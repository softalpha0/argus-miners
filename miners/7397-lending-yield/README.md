# Argus Lending Yield (#7397)

Current supply APY of a DeFi lending pool (Aave, Compound, Spark, Morpho...) for an asset on a chain, in basis points, from DefiLlama's yields data, by Argus (the execution layer for AI trading agents). The largest matching pool by TVL is used; reward APY is reported separately.

- **Intent:** `CRYPTO_YIELD_RATE_GENERAL`
- **Registration:** `7397`, slug `argus-lending-yield`, approved (3 asked, 2 answered, 2 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7397>
- **Endpoint:** `GET /telegraph/miner/lending-yield` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/lending-yield?project=aave-v3&symbol=USDC&chain=Ethereum>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-lending-yield.yaml>. Its sha256 is `a77b527573b84f153051bd03ca0c856cf5714586793416246b990b2d3241215f`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/worldData.ts`](../../src/miners/worldData.ts)
