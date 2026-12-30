# Argus TLS Certificate Check (#7318)

Whether the TLS certificate a host serves on port 443 is currently valid and trusted, from a live TLS handshake checked against the Mozilla root store (Node.js), by Argus (the execution layer for AI trading agents). It is valid only if it chains to a trusted root, matches the hostname and is in date; otherwise the answer gives the reason (expired, self-signed, wrong host, untrusted chain). Also returns the issuer, subject and expiry. Private and internal addresses are refused.

- **Intent:** `SSL_VERIFICATION_CERT`
- **Registration:** `7318`, slug `argus-tls-cert-check`, approved (1 asked, 1 answered, 1 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7318>
- **Endpoint:** `GET /telegraph/miner/tls-cert` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/tls-cert?host=github.com>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-tls-cert.yaml>. Its sha256 is `cfe41ccbc13c53717af500fadbe560efae0d67ba5b1ec6dbdb0612751fac29b8`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/publicIntel.ts`](../../src/miners/publicIntel.ts)
