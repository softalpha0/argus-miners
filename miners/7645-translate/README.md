# Argus Translation (#7645)

Machine translation of a text into a named language (about 70 languages, named in English or by ISO code, including Brazilian Portuguese and Simplified or Traditional Chinese), with the source language detected, from MyMemory and Google Translate.

- **Intent:** `LANGUAGE_TRANSLATION_GENERAL`
- **Registration:** `7645`, slug `argus-translate`, approved (5 asked, 5 answered, 5 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7645>
- **Endpoint:** `GET /telegraph/miner/translate` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/translate?text=Where%20is%20the%20station%3F&target_language=French>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-translate.yaml>. Its sha256 is `8b427c827842f5426c4fdfa9dc4cc9dc7ac444c7543e6364c486a75717ea5472`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/textData.ts`](../../src/miners/textData.ts)
