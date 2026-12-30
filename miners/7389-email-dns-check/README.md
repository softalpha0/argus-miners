# Argus Email Domain DNS Check (#7389)

Email-domain DNS check: whether the DNS lookup of the requested record type (MX, TXT...) for a domain succeeds (status NOERROR) or fails (NXDOMAIN, SERVFAIL...), plus the domain's SPF record and DMARC policy, from live DNS-over-HTTPS queries to Cloudflare 1.1.1.1 with Google 8.8.8.8 as a fallback,.

- **Intent:** `EMAIL_SECURITY_GENERAL`
- **Registration:** `7389`, slug `argus-email-dns-check`, inconclusive (0 asked, 0 answered, 0 passed); the miner is active. Check it: <https://devnode.telegraphprotocol.com/api/miners/7389>
- **Endpoint:** `GET /telegraph/miner/email-dns` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/email-dns?domain=google.com&record_type=MX>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-email-dns.yaml>. Its sha256 is `9f22315998f30f24f0910467ba068a72a6976559f06f753721d7a4e8ca432304`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/chainNet.ts`](../../src/miners/chainNet.ts)
