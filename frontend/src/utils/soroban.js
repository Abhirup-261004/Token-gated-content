import {
  BASE_FEE,
  Contract,
  Networks,
  TransactionBuilder,
  nativeToScVal,
  scValToNative,
  rpc as StellarRpc
} from "@stellar/stellar-sdk";
import { CONTRACT_ID, NETWORK_PASSPHRASE, RPC_URL } from "./config";

const server = new StellarRpc.Server(RPC_URL);

function getNetworkPassphrase() {
  if (NETWORK_PASSPHRASE === "Test SDF Network ; September 2015") {
    return Networks.TESTNET;
  }

  if (NETWORK_PASSPHRASE === "Public Global Stellar Network ; September 2015") {
    return Networks.PUBLIC;
  }

  return NETWORK_PASSPHRASE;
}

export async function checkAccess(userAddress) {
  if (!CONTRACT_ID) {
    throw new Error("Missing VITE_CONTRACT_ID in your frontend environment.");
  }

  if (!userAddress) {
    throw new Error("Wallet address is required.");
  }

  const sourceAccount = await server.getAccount(userAddress);
  const contract = new Contract(CONTRACT_ID);

  const transaction = new TransactionBuilder(sourceAccount, {
    fee: BASE_FEE,
    networkPassphrase: getNetworkPassphrase()
  })
    .addOperation(
      contract.call(
        "check_access",
        nativeToScVal(userAddress, { type: "address" })
      )
    )
    .setTimeout(30)
    .build();

  const simulation = await server.simulateTransaction(transaction);

  if (StellarRpc.Api.isSimulationError(simulation)) {
    throw new Error(`Simulation failed: ${simulation.error}`);
  }

  if (!simulation.result?.retval) {
    throw new Error("No return value was received from the contract.");
  }

  return Boolean(scValToNative(simulation.result.retval));
}
