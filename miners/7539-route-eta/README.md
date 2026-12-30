# Argus Driving ETA (#7539)

Driving time between two places: geocodes both ends with OpenStreetMap and returns the fastest road route's duration in seconds and distance in km from OSRM, at free-flow speeds,.

- **Intent:** `ROUTE_ETA_GENERAL`
- **Registration:** `7539`, slug `argus-route-eta`, approved (5 asked, 5 answered, 4 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7539>
- **Endpoint:** `GET /telegraph/miner/route-eta` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/route-eta?origin=London&destination=Manchester>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-route-eta.yaml>. Its sha256 is `16e7d55443e03ba86d7139cb8a4d61086d0e00388a688a35591cd3f5d767a9da`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/businessData.ts`](../../src/miners/businessData.ts)
