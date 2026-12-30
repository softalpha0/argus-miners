# Argus Sanctions Screen (#7399)

Screens a person or entity name against the US Treasury OFAC Specially Designated Nationals list and the UN Security Council consolidated list, with their aliases, by Argus (the execution layer for AI trading agents). Matching ignores word order, accents and legal suffixes, accepts a surname alone for a listed person and common transliterations (Hezbollah, Hizballah); a score of 0.9 or more is a match. Returns the matched entries with list, program and score.

- **Intent:** `SANCTIONS_SCREENING_MATCH_GENERAL`
- **Registration:** `7399`, slug `argus-sanctions-screen`, approved (5 asked, 5 answered, 4 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7399>
- **Endpoint:** `GET /telegraph/miner/sanctions` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/sanctions?name=Lazarus%20Group>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-sanctions.yaml>. Its sha256 is `3f1312e9049d019cc4d49f29186d3bc1004b8eee739722993d9484e58b29f44d`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/worldData.ts`](../../src/miners/worldData.ts)
