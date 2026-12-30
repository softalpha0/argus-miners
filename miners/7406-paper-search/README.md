# Argus Paper Search (#7406)

Searches scholarly papers on a topic in OpenAlex (over 250 million works) and answers with the five most relevant: titles, first author, year, venue, citation counts and DOIs, plus the total number of matches,.

- **Intent:** `ACADEMIC_SEARCH_GENERAL`
- **Registration:** `7406`, slug `argus-paper-search`, approved (5 asked, 4 answered, 4 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7406>
- **Endpoint:** `GET /telegraph/miner/papers` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/papers?query=CRISPR%20off-target%20effects>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-papers.yaml>. Its sha256 is `8be40038049a3ada16aa9c536d7e90d8c12e8da676fd7cf6c17a6d2d0ab1ee7e`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/publicRecords.ts`](../../src/miners/publicRecords.ts)
