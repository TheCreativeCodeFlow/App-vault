import Link from "next/link";
import { redirect } from "next/navigation";
import { DownloadButton } from "@/components/apps/download-button";
import { VisitTracker } from "@/components/apps/visit-tracker";
import { getAppById, getCurrentUser } from "@/lib/data";
import { formatNumber } from "@/lib/utils";

export default async function AppDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [user, app] = await Promise.all([getCurrentUser(), getAppById(id)]);

  if (!user) redirect("/");

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6 md:p-10">
      <VisitTracker appId={id} />
      <Link href="/" className="text-sm text-slate-400 hover:text-slate-200">
        ← Back to Vault
      </Link>
      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 md:p-8">
        <h1 className="text-3xl font-semibold text-slate-100">{app.name}</h1>
        <p className="mt-3 text-slate-300">{app.long_description ?? app.description}</p>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-800/60 p-4">
            <p className="text-xs text-slate-400">Total visits</p>
            <p className="text-xl text-slate-100">{formatNumber(app.total_visits)}</p>
          </div>
          <div className="rounded-xl bg-slate-800/60 p-4">
            <p className="text-xs text-slate-400">Total downloads</p>
            <p className="text-xl text-slate-100">{formatNumber(app.total_downloads)}</p>
          </div>
          <div className="rounded-xl bg-slate-800/60 p-4">
            <p className="text-xs text-slate-400">Last updated</p>
            <p className="text-xl text-slate-100">{new Date(app.updated_at).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <DownloadButton appId={id} disabled={!app.apk_path} />
          {app.web_url ? (
            <a href={app.web_url} target="_blank" rel="noreferrer" className="rounded-xl border border-slate-700 px-4 py-2 text-slate-200">
              Open Web App
            </a>
          ) : null}
        </div>
      </section>
    </main>
  );
}
