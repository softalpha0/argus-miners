# Argus Card BIN Check (#7536)

Card BIN check: identifies the card network from the published IIN ranges, plus issuing bank, country and card type from BIN registries, and says whether the prefix is structurally valid (a full number is checked with Luhn and never stored),.

- **Intent:** `PAYMENT_METHOD_VERIFY_GENERAL`
- **Registration:** `7536`, slug `argus-card-bin-check`, inconclusive (0 asked, 0 answered, 0 passed); the miner is active. Check it: <https://devnode.telegraphprotocol.com/api/miners/7536>
- **Endpoint:** `GET /telegraph/miner/card-bin` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/card-bin?bin=45717360>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-card-bin.yaml>. Its sha256 is `44abf410b4c4967fdc1c4d7ffc56786fe9c96ae7e3f882ef52c0669720705925`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/businessData.ts`](../../src/miners/businessData.ts)
