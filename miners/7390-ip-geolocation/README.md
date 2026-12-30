# Argus IP Geolocation (#7390)

Where a public IPv4 or IPv6 address is located: country, city, latitude, longitude and the network operator, from the ipwho.is geolocation database with ip-api.com as a fallback, by Argus (the execution layer for AI trading agents). Private and reserved addresses are refused with the reason.

- **Intent:** `IP_GEOLOCATION_GENERAL`
- **Registration:** `7390`, slug `argus-ip-geolocation`, inconclusive (0 asked, 0 answered, 0 passed); the miner is active. Check it: <https://devnode.telegraphprotocol.com/api/miners/7390>
- **Endpoint:** `GET /telegraph/miner/ip-geo` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/ip-geo?ip=8.8.8.8>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-ip-geo.yaml>. Its sha256 is `34c5b9800202d7fe9725dd9e079b085d467cf3aacc4dcf0673422cc875fed109`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/chainNet.ts`](../../src/miners/chainNet.ts)
