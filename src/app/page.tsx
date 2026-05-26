import { AppGrid } from "@/components/landing/app-grid";
import { AnalyticsStrip } from "@/components/landing/analytics-strip";
import { Hero } from "@/components/landing/hero";
import { UserMenu } from "@/components/auth/user-menu";
import { getAppsWithStats, getCurrentUser, getGlobalStats } from "@/lib/data";

export default async function HomePage() {
  const [apps, user, globalStats] = await Promise.all([getAppsWithStats(), getCurrentUser(), getGlobalStats()]);

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-6 md:p-10">
      <header className="flex items-center justify-end">
        {user ? <UserMenu email={user.email ?? "Authenticated user"} /> : null}
      </header>
      <Hero />
      <AnalyticsStrip totalApps={apps.length} totalVisits={globalStats.visits} totalDownloads={globalStats.downloads} />
      <AppGrid apps={apps} isAuthenticated={Boolean(user)} />
    </main>
  );
}
