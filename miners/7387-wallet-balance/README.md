# Argus Wallet Balance (#7387)

Current balance of a wallet, in whole units, for the chain's native coin or a token (by symbol such as USDC, USDT, WETH, or by contract address) on Ethereum, Base, Arbitrum, OP Mainnet, Polygon, BNB Smart Chain and Avalanche, plus native BTC and SOL. Read live from public nodes (eth_getBalance or the token's balanceOf and decimals), ENS names resolved on Ethereum, by Argus (the execution layer for AI trading agents). Unknown tokens and unresolvable names are refused with the reason.

- **Intent:** `WALLET_BALANCE_CHECK_GENERAL`
- **Registration:** `7387`, slug `argus-wallet-balance`, approved (3 asked, 2 answered, 2 passed). Check it: <https://devnode.telegraphprotocol.com/api/miners/7387>
- **Endpoint:** `GET /telegraph/miner/wallet-balance` (POST with a JSON body also works), no API key
- **Try it:** <https://tradeargusio.xyz/telegraph/miner/wallet-balance?address=vitalik.eth&chain=ethereum&token=USDC>
- **YAML:** [`miner.yaml`](miner.yaml), served to Telegraph at <https://tradeargusio.xyz/telegraph/miner-wallet-balance.yaml>. Its sha256 is `e4c812f44d9490bda5ea70c74fdb9bc1f44826a1832d5f50528083e7756a3105`, the same as the registry's `yaml_hash`.
- **Code:** [`src/miners/chainNet.ts`](../../src/miners/chainNet.ts)
