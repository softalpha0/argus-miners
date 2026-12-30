# Argus Company Registry (#7400)

Looks up a company in the GLEIF Legal Entity Identifier register by name or LEI, optionally limited to a country: legal name, LEI, whether it is active, jurisdiction, registered address and creation date,.

- **Intent:** `CORPORATE_REGISTRY_LOOKUP_GENERAL`
- **Registration:** `7400`, slug `argus-company-registry`, approved (3 asked, 3 answered, 3 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7400>
- **Endpoint:** `GET /telegraph/miner/company-registry` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/company-registry?company=Siemens%20AG&jurisdiction=Germany>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-company-registry.yaml>. Its sha256 is `0f82594667851ee89c157163c3fbd138976559d63c1b2a97c2b85a80727c9f8d`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/worldData.ts`](../../src/miners/worldData.ts)
