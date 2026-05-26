import { AppCard } from "@/components/landing/app-card";
import type { VaultApp } from "@/lib/types";

type AppGridProps = {
  apps: Array<VaultApp & { total_visits: number; total_downloads: number }>;
  isAuthenticated: boolean;
};

export function AppGrid({ apps, isAuthenticated }: AppGridProps) {
  return (
    <section id="applications" className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold text-slate-100">Applications</h2>
        <p className="text-sm text-slate-400">Browse all apps. Access unlocks after Google authentication.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {apps.map((app) => (
          <AppCard key={app.id} app={app} isAuthenticated={isAuthenticated} />
        ))}
      </div>
    </section>
  );
}
