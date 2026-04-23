import {
  getAddress,
  requestAccess
} from "@stellar/freighter-api";

export async function connectFreighter() {
  const response = await requestAccess();

  if (response?.error) {
    throw new Error(
      response.error ||
        "Freighter request was rejected or the extension is unavailable."
    );
  }

  // In @stellar/freighter-api v6.x, getAddress() returns the connected
  // public key under the "address" field.
  const responseAddress = await getAddress();

  if (responseAddress?.error) {
    throw new Error(responseAddress.error);
  }

  if (typeof responseAddress === "string") {
    return responseAddress;
  }

  if (!responseAddress?.address) {
    throw new Error("Freighter did not return a wallet address.");
  }

  return responseAddress.address;
}
