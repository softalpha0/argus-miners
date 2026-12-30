# Argus CAISO Grid Price (#7572)

Wholesale power price per MWh for a pricing node or bidding zone and settlement interval: CAISO day-ahead LMPs in USD (NP15, SP15, ZP26, PG&E, SCE, SDG&E or any node id) from CAISO OASIS; European day-ahead prices in EUR (DE-LU, FR, NL, BE, AT, CH, CZ, PL, ES, PT, IT-North, Nordic and Baltic zones) from Energy-Charts; Great Britain's market index price in GBP from Elexon.

- **Intent:** `GRID_POWER_PRICE_GENERAL`
- **Registration:** `7572`, slug `argus-caiso-grid-price`, approved (5 asked, 4 answered, 4 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7572>
- **Endpoint:** `GET /telegraph/miner/grid-price` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/grid-price?node_or_zone=NP15&interval_start=2026-12-28T10:00:00-08:00>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-grid-price.yaml>. Its sha256 is `37044c7c123c8a790e37ad2e5c12605f31731e8cbdea0065220165080a8e0c35`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/extraData.ts`](../../src/miners/extraData.ts)
