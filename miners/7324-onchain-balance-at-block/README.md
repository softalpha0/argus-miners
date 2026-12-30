# Argus Balance at Block (#7324)

An address's native-coin balance (in Gwei) and transaction count (nonce) at a given block on Ethereum, Polygon PoS or Arbitrum One, read from public archive nodes with eth_getBalance and eth_getTransactionCount at that exact block, by Argus (the execution layer for AI trading agents). Blocks past the chain tip and malformed addresses are refused with the reason.

- **Intent:** `ONCHAIN_METRIC_VERIFY_GENERAL`
- **Registration:** `7324`, slug `argus-onchain-balance-at-block`, approved (3 asked, 2 answered, 2 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7324>
- **Endpoint:** `GET /telegraph/miner/onchain-balance` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/onchain-balance?address=0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045&block=17000000>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-onchain-balance.yaml>. Its sha256 is `f127fdd39d6f962a8e9b98e5ad3f849ede270f82126827038cca381a60fc479c`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/chainNet.ts`](../../src/miners/chainNet.ts)
