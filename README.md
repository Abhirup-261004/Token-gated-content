# stellar-token-gated-content

A beginner-friendly token-gated content platform built on Stellar.

Users connect their Freighter wallet, the frontend reads the connected public
key, and a Soroban smart contract checks whether that wallet holds a required
token. If the balance is greater than `0`, premium content is shown. Otherwise,
the app shows `Access Denied`.

## Features

- Freighter wallet connect flow
- Soroban smart contract with `init` and `check_access`
- React + Vite + Tailwind CSS frontend
- Premium content gating based on token ownership
- Clean loading and error states
- No backend and no database

## Live Contract Details

### Token gate contract

- Contract ID: `CBHYMMPXBDG6KYMZ4DEBYCCLA4FENNR76RAJYYCCKRAYL5MXRBZG5YTF`
- Network: `Stellar Testnet`
- Contract explorer: [View contract](https://lab.stellar.org/r/testnet/contract/CBHYMMPXBDG6KYMZ4DEBYCCLA4FENNR76RAJYYCCKRAYL5MXRBZG5YTF)

### Demo token contract used for testing

- Token Contract ID: `CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC`
- Token type: `Native XLM Stellar Asset Contract on testnet`

Note:
Using native XLM as the gate token means any funded testnet wallet will usually
pass the access check. This is useful for demos, but for a real premium gate
you should initialize the contract with your own token contract address.

## Project Structure

```bash
stellar-token-gated-content/
├── .gitignore
├── README.md
├── contract/
│   ├── Cargo.toml
│   ├── Cargo.lock
│   ├── README.md
│   └── src/
│       └── lib.rs
├── frontend/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       ├── components/
│       │   ├── AccessGate.jsx
│       │   ├── PremiumContent.jsx
│       │   └── WalletConnect.jsx
│       └── utils/
│           ├── config.js
│           ├── freighter.js
│           └── soroban.js
└── implementation.md
```

## How It Works

1. The user clicks `Connect Freighter` in the frontend.
2. Freighter prompts the user to allow access.
3. The app reads the connected Stellar wallet address.
4. The frontend calls the deployed Soroban contract's `check_access(user)` method.
5. The contract reads the configured token contract and checks the user's balance.
6. If the balance is greater than `0`, the premium content card is displayed.

## Smart Contract

The Soroban contract lives in [contract/src/lib.rs](/Users/abhirupnandi/BlockChain/stellar-token-gated-content/contract/src/lib.rs).

It exposes:

- `init(token_address)`
- `check_access(user) -> bool`

`init` stores the token contract address in instance storage.

`check_access`:

- loads the stored token address
- creates a token client
- reads the connected wallet balance
- returns `true` when balance > `0`

## Frontend

The frontend lives in [frontend](/Users/abhirupnandi/BlockChain/stellar-token-gated-content/frontend).

Main pieces:

- [App.jsx](/Users/abhirupnandi/BlockChain/stellar-token-gated-content/frontend/src/App.jsx): page layout and state
- [WalletConnect.jsx](/Users/abhirupnandi/BlockChain/stellar-token-gated-content/frontend/src/components/WalletConnect.jsx): Freighter connect UI
- [AccessGate.jsx](/Users/abhirupnandi/BlockChain/stellar-token-gated-content/frontend/src/components/AccessGate.jsx): runs access checks and renders gated states
- [PremiumContent.jsx](/Users/abhirupnandi/BlockChain/stellar-token-gated-content/frontend/src/components/PremiumContent.jsx): simple premium content card
- [freighter.js](/Users/abhirupnandi/BlockChain/stellar-token-gated-content/frontend/src/utils/freighter.js): Freighter wallet helpers
- [soroban.js](/Users/abhirupnandi/BlockChain/stellar-token-gated-content/frontend/src/utils/soroban.js): read-only contract call helper

## Environment Variables

Create `frontend/.env` from `frontend/.env.example` and set:

```env
VITE_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org:443
VITE_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
VITE_CONTRACT_ID=CBHYMMPXBDG6KYMZ4DEBYCCLA4FENNR76RAJYYCCKRAYL5MXRBZG5YTF
```

## Quick Start

### 1. Build the contract

```bash
cd contract
stellar contract build
```

### 2. Deploy the contract

```bash
stellar contract deploy \
  --wasm target/wasm32v1-none/release/stellar_token_gated_content.wasm \
  --source alice \
  --network testnet
```

### 3. Initialize the contract

Example using the native XLM asset contract for demo purposes:

```bash
stellar contract invoke \
  --id CBHYMMPXBDG6KYMZ4DEBYCCLA4FENNR76RAJYYCCKRAYL5MXRBZG5YTF \
  --source alice \
  --network testnet \
  -- init \
  --token_address CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC
```

If you want a stricter premium gate, replace the token contract address above
with your own custom token contract ID.

### 4. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

## Deploy on Vercel

This frontend can be deployed directly on Vercel as a Vite app.

### Recommended Vercel settings

- Framework preset: `Vite`
- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`

### Environment variables to add in Vercel

```env
VITE_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org:443
VITE_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
VITE_CONTRACT_ID=CBHYMMPXBDG6KYMZ4DEBYCCLA4FENNR76RAJYYCCKRAYL5MXRBZG5YTF
```

### Notes for Vercel deployment

- The app is fully static and does not need a backend server.
- [frontend/vercel.json](/Users/abhirupnandi/BlockChain/stellar-token-gated-content/frontend/vercel.json)
  includes a simple SPA rewrite so client-side routing is safe if you extend the app later.
- Freighter wallet connection only works in browsers where the Freighter extension is installed.
- If the contract has not been initialized with a token contract address yet, deployment will still succeed but access checks may fail at runtime.

## Common Commands

Build contract:

```bash
cd /Users/abhirupnandi/BlockChain/stellar-token-gated-content/contract
stellar contract build
```

Run frontend:

```bash
cd /Users/abhirupnandi/BlockChain/stellar-token-gated-content/frontend
npm run dev
```

Build frontend:

```bash
cd /Users/abhirupnandi/BlockChain/stellar-token-gated-content/frontend
npm run build
```

Get a Stellar Asset Contract ID for a classic asset:

```bash
stellar contract id asset \
  --asset ASSET_CODE:GISSUERADDRESS \
  --network testnet
```

## Notes

- Freighter must be installed in the same browser where you open the app.
- Freighter should be set to `Stellar Testnet` while testing this project.
- The frontend contract ID has already been set locally in `frontend/.env`.
- `contract/target`, `frontend/dist`, `frontend/node_modules`, and `.env` files
  are ignored by git through the project `.gitignore`.

## Next Improvements

- Add custom creator tokens instead of using XLM
- Add multiple access tiers
- Add NFT-based gating
- Add better network mismatch handling in the UI
- Add a content management dashboard

For a more step-by-step guide, see [implementation.md](/Users/abhirupnandi/BlockChain/stellar-token-gated-content/implementation.md).
