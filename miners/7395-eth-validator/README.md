# Argus Ethereum Validator Balance (#7395)

Effective balance (gwei), current balance, status and slashing flag of an Ethereum beacon-chain validator by index, read from the beacon state at head on public beacon nodes (publicnode, then ChainSafe Lodestar), by Argus (the execution layer for AI trading agents). Indexes that do not exist are a 404.

- **Intent:** `VALIDATOR_PERFORMANCE_VERIFY_GENERAL`
- **Registration:** `7395`, slug `argus-eth-validator`, approved (5 asked, 3 answered, 3 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7395>
- **Endpoint:** `GET /telegraph/miner/validator` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/validator?validator_index=1>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-validator.yaml>. Its sha256 is `fa0fe4b198730f31d0a1131acd5a40bfb3e69b5da1026d64e6d19a6d29b6db21`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/chainData.ts`](../../src/miners/chainData.ts)
