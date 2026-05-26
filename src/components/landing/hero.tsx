"use client";

import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-blue-500/10 md:p-12">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(96,165,250,0.25),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(14,165,233,0.2),transparent_35%),radial-gradient(circle_at_60%_100%,rgba(59,130,246,0.16),transparent_40%)]" />
      <div className="max-w-3xl animate-floatIn">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-blue-300">Application Vault</p>
        <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">Secure Access to My Application Vault</h1>
        <p className="mt-6 text-lg text-slate-300">
          Mobile Applications • Web Applications • AI & ML Projects • Developer Tools
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/auth/signin"
            className="rounded-xl bg-blue-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-blue-400"
          >
            Login with Google
          </Link>
          <a href="#applications" className="rounded-xl border border-slate-700 px-5 py-3 text-slate-200 transition hover:bg-slate-800">
            Explore Applications
          </a>
        </div>
      </div>
    </section>
  );
}
