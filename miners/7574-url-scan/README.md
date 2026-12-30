# Argus URL Safety Check (#7574)

Whether a URL is safe to visit, checked against the OpenPhish live phishing feed, the Phishing Army blocklist and the URLhaus online malware domains, host and parent domains, refreshed hourly,.

- **Intent:** `URL_SCAN_VERDICT`
- **Registration:** `7574`, slug `argus-url-scan`, approved (2 asked, 2 answered, 2 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7574>
- **Endpoint:** `GET /telegraph/miner/url-scan` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/url-scan?url=https://example.com>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-url-scan.yaml>. Its sha256 is `e1ae67d277ba15f9c07d9af3e60077e26f2bdce0f6cfca5ce9cd89e1f979f2b9`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/extraData.ts`](../../src/miners/extraData.ts)
