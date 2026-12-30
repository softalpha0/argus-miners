# Argus Weather Forecast (#7398)

Weather forecast for a city or place over the next hours (default 24): high and low in degrees Celsius, peak chance of precipitation and the expected condition, from Open-Meteo with MET Norway as fallback,.

- **Intent:** `WEATHER_FORECAST_GENERAL`
- **Registration:** `7398`, slug `argus-weather-forecast`, approved (5 asked, 5 answered, 5 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7398>
- **Endpoint:** `GET /telegraph/miner/forecast` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/forecast?location=London&window_hours=24>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-forecast.yaml>. Its sha256 is `57edeb852ba894a63996d371c4bbd250fef5312865fe483ea1be317b8a1b0cb4`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/worldData.ts`](../../src/miners/worldData.ts)
