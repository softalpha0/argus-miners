# Argus Token Total Supply (#7392)

Current total supply of a token in whole tokens (decimals applied). With a chain (\"USDC on base\", or a contract address) it is read on-chain from the contract's totalSupply() and decimals() on Ethereum, Base, Arbitrum, OP Mainnet, Polygon, BNB Smart Chain or Avalanche; with a symbol alone it is the supply across all chains from CoinGecko,.

- **Intent:** `TOKEN_TOTAL_SUPPLY_VERIFY_GENERAL`
- **Registration:** `7392`, slug `argus-token-supply`, approved (4 asked, 3 answered, 3 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7392>
- **Endpoint:** `GET /telegraph/miner/token-supply` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/token-supply?token=USDC%20on%20base>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-token-supply.yaml>. Its sha256 is `b5d36dbae7c6520d32b7595746084db2916986aacf921c96437d834909f25414`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/chainData.ts`](../../src/miners/chainData.ts)
