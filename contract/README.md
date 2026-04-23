# Soroban Contract

This contract powers the token gate for the frontend app.

## What it does

- Stores a token contract address with `init(token_address)`
- Checks whether a user holds that token with `check_access(user)`
- Returns `true` when the user's balance is greater than `0`

## Functions

### `init(token_address: Address)`

Stores the token contract address in contract storage.

Call this once after deployment.

### `check_access(user: Address) -> bool`

Reads the user's balance from the configured token contract and returns:

- `true` if balance > 0
- `false` if balance == 0

## Build

```bash
stellar contract build
```

The compiled Wasm file will be created in:

```bash
target/wasm32v1-none/release/stellar_token_gated_content.wasm
```

## Notes

- Use a SEP-41 compatible token contract address.
- A Stellar Asset Contract (SAC) also works here.
- If your local Soroban CLI expects a newer SDK version, update the
  `soroban-sdk` version in `Cargo.toml` to match your installed toolchain.
