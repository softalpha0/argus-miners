# Argus DNS Record Lookup (#7388)

Whether a domain has DNS records of a given type (A, AAAA, CNAME, MX, NS, TXT, SOA, CAA, SRV, PTR), from a live DNS-over-HTTPS query to Cloudflare 1.1.1.1 with Google 8.8.8.8 as a fallback, by Argus (the execution layer for AI trading agents). Returns the records themselves and the DNS status (NOERROR, NXDOMAIN...). PTR accepts an IP address directly.

- **Intent:** `DNS_RECORD_LOOKUP_GENERAL`
- **Registration:** `7388`, slug `argus-dns-lookup`, approved (5 asked, 5 answered, 5 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7388>
- **Endpoint:** `GET /telegraph/miner/dns-lookup` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/dns-lookup?name=gmail.com&record_type=MX>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-dns-lookup.yaml>. Its sha256 is `fdf086692af714799674cbabe3784829908154c67790af024b96d0c5eb6b3fc1`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/chainNet.ts`](../../src/miners/chainNet.ts)
