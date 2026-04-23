import { useState } from "react";
import PremiumContent from "./PremiumContent";
import { checkAccess } from "../utils/soroban";

function AccessGate({ walletAddress }) {
  const [isLoading, setIsLoading] = useState(false);
  const [hasAccess, setHasAccess] = useState(null);
  const [error, setError] = useState("");

  const handleCheckAccess = async () => {
    if (!walletAddress) {
      setError("Connect your wallet before checking access.");
      setHasAccess(null);
      return;
    }

    setIsLoading(true);
    setError("");
    setHasAccess(null);

    try {
      const access = await checkAccess(walletAddress);
      setHasAccess(access);
    } catch (checkError) {
      setError(
        checkError.message || "Something went wrong while checking access."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <h2 className="text-xl font-semibold text-slate-900">2. Check Token Access</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        The app calls the Soroban contract. If your token balance is greater
        than zero, the premium area unlocks.
      </p>

      <button
        type="button"
        onClick={handleCheckAccess}
        disabled={isLoading || !walletAddress}
        className="mt-6 inline-flex items-center justify-center rounded-xl border border-slate-300 bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isLoading ? "Checking Access..." : "Check Access"}
      </button>

      {error && (
        <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {hasAccess === true && (
        <div className="mt-6">
          <PremiumContent />
        </div>
      )}

      {hasAccess === false && (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="text-lg font-semibold text-amber-900">Access Denied</h3>
          <p className="mt-2 text-sm leading-6 text-amber-800">
            Your connected wallet does not currently hold the required token.
          </p>
        </div>
      )}

      {hasAccess === null && !error && (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-5 text-sm text-slate-500">
          Connect a wallet, then run the access check.
        </div>
      )}
    </section>
  );
}

export default AccessGate;
