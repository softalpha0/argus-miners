# Argus VAT Number Check (#7537)

VAT number check: EU and Northern Ireland numbers live against the European Commission VIES register (valid, registered name and address), Norwegian numbers against the Brønnøysund register, and UK, Swiss, Australian and US numbers by their check digits,.

- **Intent:** `VENDOR_VERIFY_GENERAL`
- **Registration:** `7537`, slug `argus-vat-check`, inconclusive (0 asked, 0 answered, 0 passed); the miner is active. Check it: <https://devnode.telegraphprotocol.com/api/miners/7537>
- **Endpoint:** `GET /telegraph/miner/vat-check` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/vat-check?vendor=Google%20Ireland%20Limited&vat_number=IE6388047V>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-vat-check.yaml>. Its sha256 is `df13c93c145c744ff832ea29938783131c2036ec510558dcbf50d19d836b8606`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/businessData.ts`](../../src/miners/businessData.ts)
