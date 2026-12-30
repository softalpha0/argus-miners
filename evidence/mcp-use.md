# Telegraph MCP use: checking two suppliers

These are our own paid test questions, not outside customers. The suppliers are examples and no supplier was paid.

**Status: complete.** All six questions were sent once each, and all six have a recorded result.

## Setup

| Item | Value |
| --- | --- |
| MCP package | `@telegraphprotocol/telegraph-protocol-mcp` 2.4.2 (globally installed version) |
| Client | Claude Code 2.1.358 |
| Network | Telegraph testnet on Ethereum Sepolia, using test USDC with no real-money value. This is the package's documented default; no `TELEGRAPH_URL` override is set in the server's config. |
| Payment | Anjoman account, through an API key |
| Starting balance | $9.127999 (read at about 2026-12-30T17:12Z) |

Times for each question are the UTC timestamps on the receipts. The four supplier questions (1a, 1b, 2a, 2b) were sent together just after 2026-12-30T17:17:23Z. The two currency questions (1c, 2c) were sent later, one after the other. "Answer" is the `answer` object returned by the MCP; "Miner's text" is the `answer` string in the miner's raw result. The receipts also name the paying account's address, which is left out here.

## Supplier 1: Google Ireland Limited

### 1a. VAT check

- UTC time: 2026-12-30T17:17:32Z
- Tool: `telegraph_ask_miner`
- Input:

```json
{"miner": "argus-vat-check", "intent": "VENDOR_VERIFY_GENERAL", "params": {"vendor": "Google Ireland Limited", "vat_number": "IE6388047V"}}
```

- Miner that answered: `argus-vat-check` (Argus VAT Number Check, id 7537)
- Answer:

```json
{
  "vendor": "Google Ireland Limited",
  "vat_number": "IE6388047V",
  "valid": true,
  "registered_name": "GOOGLE IRELAND LIMITED",
  "registered_address": "3RD FLOOR, GORDON HOUSE, BARROW STREET, DUBLIN 4"
}
```

- Miner's text: "VAT number IE6388047V is valid and active in the EU VIES register, registered to GOOGLE IRELAND LIMITED at 3RD FLOOR, GORDON HOUSE, BARROW STREET, DUBLIN 4. The registered name matches Google Ireland Limited."
- Source: EU VIES, as of 2026-12-30T17:17:33.319Z, confidence 0.97
- Cost: $0.01
- Receipt: `0xcc799af6ffa3865e52ed848b8364a13105b4b09e6eab9481d17502dddf070d8b` (epoch 312)
- Signal hash: [`0xa0fd11c303d96ed4fb1c8ee32ee0ea180d2f78a5bff921fcb5a17e0765aa18cc`](https://devnode.telegraphprotocol.com/engine/v1/signal/0xa0fd11c303d96ed4fb1c8ee32ee0ea180d2f78a5bff921fcb5a17e0765aa18cc)

### 1b. Sanctions screen

- UTC time: 2026-12-30T17:17:36Z
- Tool: `telegraph_ask_miner`
- Input:

```json
{"miner": "argus-sanctions-screen", "intent": "SANCTIONS_SCREENING_MATCH_GENERAL", "params": {"name": "Google Ireland Limited"}}
```

- Miner that answered: `argus-sanctions-screen` (Argus Sanctions Screen, id 7399)
- Answer:

```json
{
  "name": "Google Ireland Limited",
  "matched": false,
  "matches": null,
  "lists": ["OFAC SDN", "UN Security Council"],
  "match_score": 0
}
```

- Field status: Telegraph marked `matches` as `missing` and the other fields as `ok`. The miner's raw result had `"matches": []`.
- Miner's text: "\"Google Ireland Limited\" does not match any entry on the OFAC SDN or UN Security Council lists."
- Source: https://sanctionssearch.ofac.treas.gov/, as of 2026-12-30T17:17:36.131Z, confidence 0.95
- Cost: $0.01
- Receipt: `0x883523ed18c493dd94ae26b438d2cdcdf688753aa268344cecbd2bace3b7efd5` (epoch 312)
- Signal hash: [`0xa4ec82f9a0a197f9f12617ac6e70967b8e6bf1484d17b77c8d0d64bf4e7d082d`](https://devnode.telegraphprotocol.com/engine/v1/signal/0xa4ec82f9a0a197f9f12617ac6e70967b8e6bf1484d17b77c8d0d64bf4e7d082d)

This checked the US (OFAC SDN) and UN lists only. It did not check the EU or UK lists, which a real payment to an Irish supplier would also need.

### 1c. Currency conversion, 1200 USD to EUR

- UTC time: 2026-12-30T17:21:55Z
- Tool: `telegraph_ask` (no miner named)
- Input:

```json
{"intent": "CURRENCY_EXCHANGE_CONVERT", "params": {"from_currency": "USD", "to_currency": "EUR", "amount": 1200}}
```

- Miner Telegraph chose: `argus-currency-convert` (Argus Currency Converter, id 7314). It was the only miner in the payment list.
- Answer:

```json
{
  "converted_amount": 1131.96
}
```

- Miner's text: "1200 USD is 1131.96 EUR."
- Rate and source: 0.9433, live mid-market rate from Yahoo Finance, as of 2026-12-30T17:21:55.129Z, confidence 1
- Cost: $0.01
- Receipt: `0x7969df5c2675b104246b2c7540f80ccf9ac13e7dc684c645e187f6418fdac196` (epoch 312)
- Signal hash: [`0x3d9e47df3d6ed119231503a22fdd5528eebc7c46b28466d47fe0a66cc47118d1`](https://devnode.telegraphprotocol.com/engine/v1/signal/0x3d9e47df3d6ed119231503a22fdd5528eebc7c46b28466d47fe0a66cc47118d1)

## Supplier 2: Microsoft Ireland Operations Limited

### 2a. VAT check

- UTC time: 2026-12-30T17:17:39Z
- Tool: `telegraph_ask_miner`
- Input:

```json
{"miner": "argus-vat-check", "intent": "VENDOR_VERIFY_GENERAL", "params": {"vendor": "Microsoft Ireland Operations Limited", "vat_number": "IE8256796U"}}
```

- Miner that answered: `argus-vat-check` (Argus VAT Number Check, id 7537)
- Answer:

```json
{
  "vendor": "Microsoft Ireland Operations Limited",
  "vat_number": "IE8256796U",
  "valid": true,
  "registered_name": "MICROSOFT IRELAND OPERATIONS LIMITED",
  "registered_address": "ONE MICROSOFT PLACE, SOUTH COUNTY BUSINESS PARK, LEOPARDSTOWN, DUBLIN 18"
}
```

- Miner's text: "VAT number IE8256796U is valid and active in the EU VIES register, registered to MICROSOFT IRELAND OPERATIONS LIMITED at ONE MICROSOFT PLACE, SOUTH COUNTY BUSINESS PARK, LEOPARDSTOWN, DUBLIN 18. The registered name matches Microsoft Ireland Operations Limited."
- Source: EU VIES, as of 2026-12-30T17:17:39.734Z, confidence 0.97
- Cost: $0.01
- Receipt: `0x2efd6d9052ea5f12ee83136afcea16a171529fee85dcf6f1acb84e14c53c9f85` (epoch 312)
- Signal hash: [`0x94d22eb9f3ed0e3a5e53b8ab090c22a8b37e5759c9420c8fafc8bafadc613929`](https://devnode.telegraphprotocol.com/engine/v1/signal/0x94d22eb9f3ed0e3a5e53b8ab090c22a8b37e5759c9420c8fafc8bafadc613929)

### 2b. Sanctions screen

- UTC time: 2026-12-30T17:17:41Z
- Tool: `telegraph_ask_miner`
- Input:

```json
{"miner": "argus-sanctions-screen", "intent": "SANCTIONS_SCREENING_MATCH_GENERAL", "params": {"name": "Microsoft Ireland Operations Limited"}}
```

- Miner that answered: `argus-sanctions-screen` (Argus Sanctions Screen, id 7399)
- Answer:

```json
{
  "name": "Microsoft Ireland Operations Limited",
  "matched": false,
  "matches": null,
  "lists": ["OFAC SDN", "UN Security Council"],
  "match_score": 0
}
```

- Field status: Telegraph marked `matches` as `missing` and the other fields as `ok`. The miner's raw result had `"matches": []`.
- Miner's text: "\"Microsoft Ireland Operations Limited\" does not match any entry on the OFAC SDN or UN Security Council lists."
- Source: https://sanctionssearch.ofac.treas.gov/, as of 2026-12-30T17:17:41.997Z, confidence 0.95
- Cost: $0.01
- Receipt: `0xd235ed1457544512d0d498d2e967b7c58a018c7690a5911180893672ebc0d1bc` (epoch 312)
- Signal hash: [`0xd4423286ef91f0170b46e435d5ee885032e200f69e8fa28109a6fa38abc6622d`](https://devnode.telegraphprotocol.com/engine/v1/signal/0xd4423286ef91f0170b46e435d5ee885032e200f69e8fa28109a6fa38abc6622d)

This checked the US (OFAC SDN) and UN lists only. It did not check the EU or UK lists, which a real payment to an Irish supplier would also need.

### 2c. Currency conversion, 2500 USD to EUR

- UTC time: 2026-12-30T17:22:08Z
- Tool: `telegraph_ask` (no miner named)
- Input:

```json
{"intent": "CURRENCY_EXCHANGE_CONVERT", "params": {"from_currency": "USD", "to_currency": "EUR", "amount": 2500}}
```

- Miner Telegraph chose: `argus-currency-convert` (Argus Currency Converter, id 7314). It was the only miner in the payment list.
- Answer:

```json
{
  "converted_amount": 2358.25
}
```

- Miner's text: "2500 USD is 2358.25 EUR."
- Rate and source: 0.9433, live mid-market rate from Yahoo Finance, as of 2026-12-30T17:22:08.278Z, confidence 1
- Cost: $0.01
- Receipt: `0xc5b7bbc5897f717639ff7e635e0cbfe31ae1a34a4d70879ac4db1640cf1379ba` (epoch 312)
- Signal hash: [`0x0cedb7c4be7a8bb6d723e6ec90ccb35c1cf8c5ca76b16af5f763629c2d2f7f21`](https://devnode.telegraphprotocol.com/engine/v1/signal/0x0cedb7c4be7a8bb6d723e6ec90ccb35c1cf8c5ca76b16af5f763629c2d2f7f21)

## Other events

- Before the session's MCP reconnect, the Telegraph server timed out after 30 seconds and its tools were unavailable. Nothing was asked or spent.
- Two free lookups (`telegraph_find_miners` for argus-vat-check and `telegraph_intent` for CURRENCY_EXCHANGE_CONVERT) returned "fetch failed". They were not paid questions.

## Balance

| | Start (about 17:12Z) | Close (about 17:22Z) | Change |
| --- | --- | --- | --- |
| Spendable | $9.127999 | $9.067999 | -$0.06 |
| Total | $9.127999 | $9.127999 | $0.00 |
| Not yet charged | $0 | $0.06 | +$0.06 |

The six questions cost $0.01 each, $0.06 in total. At the closing read, that $0.06 had been taken off the spendable balance but was still listed as not yet charged, so the total had not changed.

## Cost limit

- The plan was a $0.01 limit on each currency question (`max_budget_usd: 0.01`) and at most $0.10 in total.
- `telegraph_ask` in this package version has no per-question limit input, so the $0.01 limit could not be set. The server's own settings cap each `telegraph_ask` at $0.10.
- Before the currency questions were sent, the account owner approved raising the total limit to $0.30 of test USDC.
- Actual spend was $0.06, which is also within the original $0.10 total. Each currency question cost the planned $0.01.
