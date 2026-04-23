import { useState } from "react";
import WalletConnect from "./components/WalletConnect";
import AccessGate from "./components/AccessGate";

function App() {
  const [walletAddress, setWalletAddress] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-brand-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 rounded-3xl border border-white/80 bg-white/90 p-8 shadow-soft backdrop-blur">
          <p className="mb-3 inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-brand-700">
            Stellar + Soroban
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            Token-Gated Content Platform
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Connect your Freighter wallet, check token ownership on Stellar,
            and unlock premium content only for holders.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-[1fr,1.2fr]">
          <WalletConnect
            walletAddress={walletAddress}
            onConnect={setWalletAddress}
          />
          <AccessGate walletAddress={walletAddress} />
        </div>
      </div>
    </div>
  );
}

export default App;
