function PremiumContent() {
  return (
    <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6">
      <p className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
        Premium Unlocked
      </p>
      <h3 className="mt-4 text-2xl font-bold text-slate-900">
        Exclusive Holder Content
      </h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">
        Welcome to the token-gated section. This could contain a private report,
        premium article, alpha community invite, downloadable asset, or any
        members-only content you want to protect with Stellar tokens.
      </p>

      <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-slate-100">
        <p className="text-sm font-semibold">Hackathon Demo Content</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Token holders get early product updates, launch materials, and access
          to future gated experiences.
        </p>
      </div>
    </div>
  );
}

export default PremiumContent;
