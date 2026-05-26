import { redirect } from "next/navigation";
import { AdminPanel } from "@/components/admin/admin-panel";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser, isAdmin } from "@/lib/data";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  const admin = await isAdmin(user.id);
  if (!admin) redirect("/");

  const supabase = await createClient();
  const [{ data: apps }, { data: stats }, { count: visits }, { count: downloads }] = await Promise.all([
    supabase.from("apps").select("*").order("created_at", { ascending: false }),
    supabase.from("app_stats").select("*"),
    supabase.from("app_visits").select("id", { count: "exact", head: true }),
    supabase.from("app_downloads").select("id", { count: "exact", head: true }),
  ]);

  const statsByApp = Object.fromEntries(
    (stats ?? []).map((entry) => [entry.app_id as string, { visits: Number(entry.total_visits ?? 0), downloads: Number(entry.total_downloads ?? 0) }]),
  );

  return (
    <main className="mx-auto max-w-6xl p-6 md:p-10">
      <h1 className="mb-6 text-3xl font-semibold text-slate-100">Admin Dashboard</h1>
      <AdminPanel apps={apps ?? []} statsByApp={statsByApp} globalStats={{ visits: visits ?? 0, downloads: downloads ?? 0 }} />
    </main>
  );
}
