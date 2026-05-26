"use client";

export default function ErrorPage() {
  return (
    <main className="mx-auto max-w-4xl p-10">
      <h1 className="text-2xl font-semibold text-slate-100">Configuration required</h1>
      <p className="mt-3 text-slate-300">
        Ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are configured.
      </p>
    </main>
  );
}
