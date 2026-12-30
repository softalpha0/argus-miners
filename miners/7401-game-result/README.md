# Argus Game Result (#7401)

Final result of a finished game (teams and, ideally, the date): winner, home and away teams and final scores, from ESPN scoreboards for the NFL, NBA, NHL, MLB, WNBA, NCAA football and basketball, Premier League, La Liga, Serie A, Bundesliga, Ligue 1, Champions League and MLS, by Argus (the execution layer for AI trading agents). Unfinished games are refused.

- **Intent:** `GAME_RESULT_GENERAL`
- **Registration:** `7401`, slug `argus-game-result`, approved (5 asked, 3 answered, 3 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7401>
- **Endpoint:** `GET /telegraph/miner/game-result` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/game-result?game=Patriots%20at%20Chiefs%202026-12-21>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-game-result.yaml>. Its sha256 is `a9790264ab33def5d8c2fc57220692453c4aeb15259c5cdf81f7096b8d08512d`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/worldData.ts`](../../src/miners/worldData.ts)
