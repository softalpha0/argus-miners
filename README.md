# Argus miners

39 Telegraph miners built by Argus for Telegraph Hackathon Season II, Part 2 (Miners track). Each one answers a Telegraph intent from a primary public source: exchanges, central banks, chain nodes, government registers, scoreboards and threat feeds. No API keys, and no AI model makes up the figures. When a source can't answer, the miner says so instead of guessing.

All 39 are registered and active on Telegraph's devnode registry, owner `0x75FB8d9331861efA58c33e31e8DeC87690546De8`. 35 passed validation outright; the other 4 came back inconclusive and are active.

**Live page:** <https://tradeargusio.xyz/#/miners>, with each miner's registry status read live and a Try it button that asks it.

**Demo video:** <https://youtu.be/MzTOJ2_on1U> (2:18)

Every miner has its own folder with its YAML, exactly as registered (same sha256 as the registry's `yaml_hash`), and a short README with the intent, a live example and the registry link.

## Paid use through Telegraph's MCP

On 30 and 31 December 2026 (UTC) we put 45 questions to our miners through the Telegraph MCP. 44 were answered, for $0.44 in test USDC. These are our own tests, not customers.

| Test | Questions | Answered | Cost |
|---|---|---|---|
| [Checking three example suppliers](evidence/mcp-use.md) | 9 | 9 | $0.09 |
| [One question to each of the other 36 miners](evidence/mcp-all-miners.md) | 36 | 35 | $0.35 |
| **Total** | **45** | **44** | **$0.44** |

- **Which miner Telegraph chose:** for the three currency questions we named no miner, and Telegraph chose `argus-currency-convert` each time. We named the miner for all the others.
- **What failed:** `argus-weather-now`. Telegraph said it could not route the question on all four tries, and didn't charge for them. So 38 of the 39 miners have answered a paid question.
- **Asked again:** `argus-cve-cvss` rejected the first request's parameters, unbilled, and answered when asked in plain words. It counts as one question.

Both evidence files give the inputs, answers, costs, receipts and links to the public records.

## Miners

| ID | Miner | Intent | Validation |
|---|---|---|---|
| 7308 | [ASX Share Price](miners/7308-asx-share-price) | `STOCK_PRICE_ASX_EQUITY` | approved |
| 7311 | [US Stock Price](miners/7311-us-stock-price) | `STOCK_PRICE_US_EQUITY` | approved |
| 7312 | [USD/EUR Rate](miners/7312-fx-usd-eur) | `FX_NOW_EUR` | approved |
| 7313 | [USD/SEK Rate](miners/7313-fx-usd-sek) | `FX_NOW_SEK` | approved |
| 7314 | [Currency Converter](miners/7314-currency-convert) | `CURRENCY_EXCHANGE_CONVERT` | approved |
| 7315 | [USD/CAD Rate](miners/7315-fx-usd-cad) | `FX_NOW_CAD` | approved |
| 7316 | [Crypto Spot Price](miners/7316-crypto-spot) | `CRYPTO_PRICE_USD` | approved |
| 7317 | [Current Temperature](miners/7317-weather-now) | `WEATHER_CHECK_TEMPERATURE` | approved |
| 7318 | [TLS Certificate Check](miners/7318-tls-cert-check) | `SSL_VERIFICATION_CERT` | approved |
| 7319 | [CVE Severity Score](miners/7319-cve-cvss) | `CVE_LOOKUP_CVSS` | approved |
| 7323 | [Gas Price](miners/7323-gas-price) | `GAS_PRICE_GENERAL` | approved |
| 7324 | [Balance at Block](miners/7324-onchain-balance-at-block) | `ONCHAIN_METRIC_VERIFY_GENERAL` | approved |
| 7387 | [Wallet Balance](miners/7387-wallet-balance) | `WALLET_BALANCE_CHECK_GENERAL` | approved |
| 7388 | [DNS Record Lookup](miners/7388-dns-lookup) | `DNS_RECORD_LOOKUP_GENERAL` | approved |
| 7389 | [Email Domain DNS Check](miners/7389-email-dns-check) | `EMAIL_SECURITY_GENERAL` | inconclusive |
| 7390 | [IP Geolocation](miners/7390-ip-geolocation) | `IP_GEOLOCATION_GENERAL` | inconclusive |
| 7392 | [Token Total Supply](miners/7392-token-supply) | `TOKEN_TOTAL_SUPPLY_VERIFY_GENERAL` | approved |
| 7394 | [Bitcoin Hashprice](miners/7394-btc-hashprice) | `MINING_HASHPRICE_VERIFY_GENERAL` | approved |
| 7395 | [Ethereum Validator Balance](miners/7395-eth-validator) | `VALIDATOR_PERFORMANCE_VERIFY_GENERAL` | approved |
| 7397 | [Lending Yield](miners/7397-lending-yield) | `CRYPTO_YIELD_RATE_GENERAL` | approved |
| 7398 | [Weather Forecast](miners/7398-weather-forecast) | `WEATHER_FORECAST_GENERAL` | approved |
| 7399 | [Sanctions Screen](miners/7399-sanctions-screen) | `SANCTIONS_SCREENING_MATCH_GENERAL` | approved |
| 7400 | [Company Registry](miners/7400-company-registry) | `CORPORATE_REGISTRY_LOOKUP_GENERAL` | approved |
| 7401 | [Game Result](miners/7401-game-result) | `GAME_RESULT_GENERAL` | approved |
| 7403 | [Weather History](miners/7403-weather-history) | `WEATHER_FORECAST_VERIFY_GENERAL` | approved |
| 7404 | [Storm Risk](miners/7404-storm-risk) | `STORM_ALERT_GENERAL` | approved |
| 7406 | [Paper Search](miners/7406-paper-search) | `ACADEMIC_SEARCH_GENERAL` | approved |
| 7536 | [Card BIN Check](miners/7536-card-bin-check) | `PAYMENT_METHOD_VERIFY_GENERAL` | inconclusive |
| 7537 | [VAT Number Check](miners/7537-vat-check) | `VENDOR_VERIFY_GENERAL` | inconclusive |
| 7539 | [Driving ETA](miners/7539-route-eta) | `ROUTE_ETA_GENERAL` | approved |
| 7540 | [News Headlines](miners/7540-news-headlines) | `NEWS_HEADLINES_GENERAL` | approved |
| 7572 | [CAISO Grid Price](miners/7572-caiso-grid-price) | `GRID_POWER_PRICE_GENERAL` | approved |
| 7573 | [Published Interest Rates](miners/7573-published-rates) | `LOAN_INTEREST_RATE_QUOTE_GENERAL` | approved |
| 7574 | [URL Safety Check](miners/7574-url-scan) | `URL_SCAN_VERDICT` | approved |
| 7575 | [Threat Indicator Check](miners/7575-threat-intel) | `THREAT_INTELLIGENCE_INDICATOR` | approved |
| 7578 | [URL Threat Feed Check](miners/7578-url-safe) | `URL_SAFE_GENERAL` | approved |
| 7583 | [Malware Hash Check](miners/7583-malware-hash) | `MALWARE_DETECTION_HASH` | approved |
| 7598 | [CVE Triage](miners/7598-cve-triage) | `VULNERABILITY_TRIAGE_GENERAL` | approved |
| 7645 | [Translation](miners/7645-translate) | `LANGUAGE_TRANSLATION_GENERAL` | approved |

## How it's built

- [`src/server.ts`](src/server.ts): one Fastify server that runs all 39 miners.
- [`src/miners/`](src/miners): the code, one file per group of sources (market quotes, chain data, public records and so on).
- `miners/<id>-<name>/miner.yaml`: what Telegraph fetches from `https://tradeargusio.xyz/telegraph/<file>`. [`miners/catalog.json`](miners/catalog.json) maps each folder to its file name, endpoint and registration.
- [`test/`](test): unit tests for every miner, plus a check that each YAML still matches its registered hash and is served where Telegraph looks for it.

The live miners at https://tradeargusio.xyz run this same code inside the Argus server ([softalpha0/Argus](https://github.com/softalpha0/Argus)). This repo runs them on their own.

## Run it

Needs Node 20 or later.

```
npm install
npm test
npm run dev
```

Then, for example:

```
curl "http://localhost:8080/telegraph/miner/translate?text=Where%20is%20the%20station%3F&target_language=French"
curl "http://localhost:8080/telegraph/miner/vuln-triage?cve_id=CVE-2021-44228"
curl http://localhost:8080/
```

For production: `npm run build`, then `npm start`. It listens on `PORT` (default 8080).

## Notes

- Every endpoint is rate-limited per caller IP.
- Texts sent to the translation miner aren't logged, only their length. Card numbers sent to the card BIN miner are redacted in logs.
- Argus's two earlier miners, the Strike price miner (#6262) and the pool liquidity miner (#6666), need an API key and Strike's order book, so they stay in the Argus repo.
