# stellar-token-gated-content Implementation Guide

## Step 1: Prerequisites

Make sure you have the following installed:

- Node.js 18+
- npm
- Rust
- Cargo
- Stellar CLI / Soroban CLI
- Freighter wallet browser extension

You should also have:

- a funded Stellar testnet account in Freighter
- a token contract address that your users will hold

## Step 2: Install Soroban CLI

Install the Stellar CLI if you do not have it already:

```bash
cargo install --locked stellar-cli
```

Check that it works:

```bash
stellar --version
```

If you already have the CLI but your SDK versions do not match, update the CLI:

```bash
cargo install --locked stellar-cli --force
```

## Step 3: Build the Contract

Move into the contract folder:

```bash
cd contract
```

Build the Soroban contract:

```bash
stellar contract build
```

After a successful build, the Wasm file should be created at:

```bash
target/wasm32v1-none/release/stellar_token_gated_content.wasm
```

## Step 4: Deploy to Stellar Testnet

First, set up a testnet identity in the CLI if you have not done that yet:

```bash
stellar keys generate alice --network testnet
```

Fund that account if needed:

```bash
stellar keys fund alice --network testnet
```

Upload and deploy the contract:

```bash
stellar contract deploy \
  --wasm target/wasm32v1-none/release/stellar_token_gated_content.wasm \
  --source alice \
  --network testnet
```

Copy the returned contract ID. You will use it in the frontend `.env` file.

## Step 5: Initialize Contract with Token Address

You need the token contract address that should act as the gate.

Call `init` once:

```bash
stellar contract invoke \
  --id YOUR_DEPLOYED_CONTRACT_ID \
  --source alice \
  --network testnet \
  -- init \
  --token_address YOUR_TOKEN_CONTRACT_ADDRESS
```

This stores the token address inside the contract.

## Step 6: Setup Frontend

Open a new terminal and move into the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create an environment file:

```bash
cp .env.example .env
```

Update `.env` with your deployed contract details:

```env
VITE_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org:443
VITE_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
VITE_CONTRACT_ID=YOUR_DEPLOYED_CONTRACT_ID
```

## Step 7: Connect Freighter

In your browser:

1. Install Freighter if you have not already.
2. Create or import a wallet.
3. Switch Freighter to Stellar testnet.
4. Fund the wallet using Friendbot if needed.
5. Add the required token to Freighter if you want to inspect balances there.

The app only reads the wallet address and uses it to check access through the contract.

## Step 8: Run and Test

Start the frontend:

```bash
npm run dev
```

Open the local Vite URL in your browser.

Test the full flow:

1. Connect Freighter.
2. Confirm the displayed public key matches your wallet.
3. Click `Check Access`.
4. If the wallet holds the configured token, premium content appears.
5. If not, the UI shows `Access Denied`.

## Deployment Guide

### Contract deployment summary

1. Build the contract with `stellar contract build`.
2. Deploy it to testnet with `stellar contract deploy`.
3. Save the returned contract ID.
4. Initialize the contract with the token contract address using `stellar contract invoke`.

### Frontend deployment summary

1. Add your environment variables.
2. Run `npm install`.
3. Run `npm run build`.
4. Deploy the `frontend/dist` folder to any static host like Vercel, Netlify, or GitHub Pages.

## Quick Start

### Contract build

```bash
cd contract
stellar contract build
```

### Contract deploy

```bash
stellar contract deploy \
  --wasm target/wasm32v1-none/release/stellar_token_gated_content.wasm \
  --source alice \
  --network testnet
```

### Frontend install

```bash
cd frontend
npm install
```

### Frontend run

```bash
npm run dev
```

## Common Errors

### Freighter not installed

Problem:
The app cannot detect the wallet extension.

Fix:
Install Freighter in your browser and refresh the page.

### Wrong Stellar network

Problem:
Your wallet is on mainnet but the app is configured for testnet, or the reverse.

Fix:
Make sure Freighter and your frontend environment variables point to the same network.

### Invalid contract ID

Problem:
The frontend cannot call the contract.

Fix:
Double-check `VITE_CONTRACT_ID` in `.env` and confirm the contract was deployed successfully.

### Token balance check not working

Problem:
The contract returns false even though you expected true.

Fix:
Verify that:

- the contract was initialized with the correct token contract address
- the connected wallet actually holds the token
- the token follows the expected SEP-41 interface

### RPC URL issues

Problem:
Simulation or contract reads fail.

Fix:
Check that `VITE_SOROBAN_RPC_URL` is valid and reachable, and use the correct testnet RPC endpoint.

## Future Improvements

- Support multiple premium tiers with different token balance thresholds
- Add NFT-based gating for collectible ownership
- Build a creator dashboard for uploading gated posts
- Add paid memberships and token purchase flows
- Store metadata or content on IPFS or on-chain for stronger decentralization
