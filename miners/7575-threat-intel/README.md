# Argus Threat Indicator Check (#7575)

Whether an IP address, domain, URL or CVE is reported as malicious: IPs against IPsum (30+ blocklists), Spamhaus DROP and Tor exits, domains against Phishing Army, URLhaus and OpenPhish, CVEs against the CISA Known Exploited Vulnerabilities catalog,.

- **Intent:** `THREAT_INTELLIGENCE_INDICATOR`
- **Registration:** `7575`, slug `argus-threat-intel`, approved (4 asked, 4 answered, 4 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7575>
- **Endpoint:** `GET /telegraph/miner/threat-intel` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/threat-intel?indicator=CVE-2021-44228>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-threat-intel.yaml>. Its sha256 is `a7c092eb25dcac03c2ddc64fbd8eea7d5066d3fbae8d34a84bff2318adf98d6c`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/extraData.ts`](../../src/miners/extraData.ts)
