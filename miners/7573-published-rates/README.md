# Argus Published Interest Rates (#7573)

The latest published value of a named interest rate in percent from FRED: Freddie Mac 30- and 15-year mortgage averages, jumbo, FHA and VA mortgage rates, bank prime, fed funds, SOFR, IORB, Treasury yields, credit card, auto and personal loan rates and ECB policy rates, with the observation date,.

- **Intent:** `LOAN_INTEREST_RATE_QUOTE_GENERAL`
- **Registration:** `7573`, slug `argus-published-rates`, approved (5 asked, 3 answered, 3 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7573>
- **Endpoint:** `GET /telegraph/miner/loan-rate` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/loan-rate?rate=30-year%20fixed%20mortgage>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-loan-rate.yaml>. Its sha256 is `9ff3bbfd7d14c0cf9ad97c858c3f7c0e20732afa58947943686ed555ffe247a2`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/extraData.ts`](../../src/miners/extraData.ts)
