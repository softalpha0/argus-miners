# Argus Weather History (#7403)

Recorded weather for a city on a past date: high and low in degrees Celsius, precipitation and the condition, from the Open-Meteo historical archive (ERA5), by Argus (the execution layer for AI trading agents). Future dates are refused.

- **Intent:** `WEATHER_FORECAST_VERIFY_GENERAL`
- **Registration:** `7403`, slug `argus-weather-history`, approved (5 asked, 5 answered, 5 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7403>
- **Endpoint:** `GET /telegraph/miner/weather-history` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/weather-history?location=London&date=2026-12-20>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-weather-history.yaml>. Its sha256 is `0f900406265798a0179709993a61fdde6942f67a127a6ead9a1390ca3b02cb6e`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/publicRecords.ts`](../../src/miners/publicRecords.ts)
