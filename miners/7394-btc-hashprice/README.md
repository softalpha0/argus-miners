# Argus Bitcoin Hashprice (#7394)

Bitcoin hashprice at a given block height, in satoshis per PH/s per day: the block's reward (subsidy plus fees) times 144 blocks a day, divided by the network hashrate implied by that block's difficulty (difficulty x 2^32 / 600 s). Block data from mempool.space with blockstream.info as a fallback,.

- **Intent:** `MINING_HASHPRICE_VERIFY_GENERAL`
- **Registration:** `7394`, slug `argus-btc-hashprice`, approved (3 asked, 3 answered, 3 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7394>
- **Endpoint:** `GET /telegraph/miner/hashprice` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/hashprice?block_height=880000>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-hashprice.yaml>. Its sha256 is `58fec202d65d209eedfa6eb3f0f2c99eaa8a9b8c174dfac0e6e211227233c0d5`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/chainData.ts`](../../src/miners/chainData.ts)
