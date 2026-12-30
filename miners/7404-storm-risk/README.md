# Argus Storm Risk (#7404)

Storm and weather-disruption risk for a place over the next hours (default 24), from 0 to 1 with a named grade, from Open-Meteo's hourly forecast of wind gusts, rain and thunderstorms, by Argus (the execution layer for AI trading agents). The formula is stated in every answer.

- **Intent:** `STORM_ALERT_GENERAL`
- **Registration:** `7404`, slug `argus-storm-risk`, approved (5 asked, 5 answered, 4 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7404>
- **Endpoint:** `GET /telegraph/miner/storm-risk` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/storm-risk?location=Reykjavik&window_hours=72>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-storm-risk.yaml>. Its sha256 is `642c628ac1af95ef1e76d7b9878f9eff1c6653d3941e7f4275b30fc511992a08`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/publicRecords.ts`](../../src/miners/publicRecords.ts)
