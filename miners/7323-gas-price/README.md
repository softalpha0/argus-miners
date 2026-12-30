# Argus Gas Price (#7323)

Current gas price in gwei on Ethereum, Base, Arbitrum, OP Mainnet, Polygon, BNB Smart Chain or Avalanche, read live from the chain's own public nodes (eth_gasPrice, several nodes per chain, first good answer wins), by Argus (the execution layer for AI trading agents). Also gives the USD cost of a plain 21,000-gas transfer at the CoinPaprika price and the block it was read at. Chains it does not cover are refused with the reason, never guessed.

- **Intent:** `GAS_PRICE_GENERAL`
- **Registration:** `7323`, slug `argus-gas-price`, approved (4 asked, 4 answered, 3 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7323>
- **Endpoint:** `GET /telegraph/miner/gas-price` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/gas-price?chain=ethereum>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-gas-price.yaml>. Its sha256 is `015dfc02ee9d2563dc42ddb533a214bd0dd8f0cade33399351367f36ad5819b5`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/chainNet.ts`](../../src/miners/chainNet.ts)
