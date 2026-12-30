# Argus URL Threat Feed Check (#7578)

Whether a URL or domain is listed as malicious across live threat feeds (OpenPhish, Phishing Army, URLhaus online malware domains), with the number of feeds flagging it and a Safe or Malicious verdict,.

- **Intent:** `URL_SAFE_GENERAL`
- **Registration:** `7578`, slug `argus-url-safe`, approved (3 asked, 3 answered, 3 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7578>
- **Endpoint:** `GET /telegraph/miner/url-scan` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/url-scan?url=https://example.com>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-url-safe.yaml>. Its sha256 is `913de9cc1f6643a9c086a9dad6efc4c2416786d72855f17ea466082513bef7ef`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/extraData.ts`](../../src/miners/extraData.ts)
