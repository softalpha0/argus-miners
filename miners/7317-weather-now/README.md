# Argus Current Temperature (#7317)

The current air temperature in degrees Celsius for a city, place or latitude,longitude, by Argus (the execution layer for AI trading agents). The place is found with Open-Meteo's geocoder (OpenStreetMap Nominatim as a fallback) and the temperature comes from Open-Meteo's current conditions, with MET Norway and then wttr.in as fallbacks; the answer names the source, the coordinates used and the observation time. A place that can't be found is refused, never guessed.

- **Intent:** `WEATHER_CHECK_TEMPERATURE`
- **Registration:** `7317`, slug `argus-weather-now`, approved (2 asked, 2 answered, 2 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7317>
- **Endpoint:** `GET /telegraph/miner/weather` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/weather?location=London>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-weather.yaml>. Its sha256 is `4eeb09735581581773ad551e463047723cb0507e4c281865176cbccfa1a32671`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/publicIntel.ts`](../../src/miners/publicIntel.ts)
