import { useState } from "react";
import { connectFreighter } from "../utils/freighter";

function shortenAddress(address) {
  if (!address) {
    return "";
  }

  return `${address.slice(0, 6)}...${address.slice(-6)}`;
}

function WalletConnect({ walletAddress, onConnect }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleConnect = async () => {
    setIsLoading(true);
    setError("");

    try {
      const publicKey = await connectFreighter();
      onConnect(publicKey);
    } catch (connectError) {
      const message =
        connectError.message || "Could not connect to Freighter.";

      if (
        message.toLowerCase().includes("freighter") &&
        message.toLowerCase().includes("install")
      ) {
        setError(message);
      } else {
        setError(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <h2 className="text-xl font-semibold text-slate-900">1. Connect Wallet</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        This app uses Freighter to read your public key and check token-based
        access.
      </p>

      <button
        type="button"
        onClick={handleConnect}
        disabled={isLoading}
        className="mt-6 inline-flex items-center justify-center rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isLoading ? "Connecting..." : walletAddress ? "Reconnect Wallet" : "Connect Freighter"}
      </button>

      <div className="mt-6 rounded-2xl bg-slate-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Connected Address
        </p>
        <p className="mt-2 break-all font-mono text-sm text-slate-800">
          {walletAddress || "No wallet connected yet."}
        </p>
        {walletAddress && (
          <p className="mt-2 text-sm text-emerald-600">
            Ready: {shortenAddress(walletAddress)}
          </p>
        )}
      </div>

      {error && (
        <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}
    </section>
  );
}

export default WalletConnect;
