#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, token, Address, Env};

// We store the token contract address under this key.
#[contracttype]
pub enum DataKey {
    TokenAddress,
}

#[contract]
pub struct TokenGatedContentContract;

#[contractimpl]
impl TokenGatedContentContract {
    /// Save the token contract address that this gate should check.
    ///
    /// This should be called once right after deployment.
    pub fn init(env: Env, token_address: Address) {
        if env.storage().instance().has(&DataKey::TokenAddress) {
            panic!("contract already initialized");
        }

        env.storage()
            .instance()
            .set(&DataKey::TokenAddress, &token_address);

        // Extend the lifetime of the instance storage so the contract state
        // stays available for a long time on testnet.
        env.storage().instance().extend_ttl(100, 10_000);
    }

    /// Return true when the given user holds more than 0 units of the token.
    pub fn check_access(env: Env, user: Address) -> bool {
        let token_address: Address = env
            .storage()
            .instance()
            .get(&DataKey::TokenAddress)
            .expect("token address not set");

        // TokenClient works with SEP-41 compatible tokens, including
        // Stellar Asset Contracts and regular Soroban token contracts.
        let token_client = token::TokenClient::new(&env, &token_address);
        let balance = token_client.balance(&user);

        balance > 0
    }
}
