import { createClient } from "@/lib/supabase/server";
import type { AppStats, VaultApp } from "@/lib/types";

function isMissingRelationError(error: unknown) {
  return Boolean(
    error &&
      typeof error === "object" &&
      "code" in error &&
      (error as { code?: string }).code === "PGRST205",
  );
}

export async function getAppsWithStats() {
  const supabase = await createClient();
  const [{ data: apps, error: appError }, { data: stats, error: statError }] = await Promise.all([
    supabase.from("apps").select("*").eq("is_published", true).order("created_at", { ascending: false }),
    supabase.from("app_stats").select("*"),
  ]);

  if (isMissingRelationError(appError)) return [];
  if (appError) throw appError;
  if (statError && !isMissingRelationError(statError)) throw statError;

  const statMap = new Map<string, AppStats>();
  (stats ?? []).forEach((entry) => statMap.set(entry.app_id, entry as AppStats));

  return (apps ?? []).map((app) => ({
    ...(app as VaultApp),
    total_visits: statMap.get(app.id)?.total_visits ?? 0,
    total_downloads: statMap.get(app.id)?.total_downloads ?? 0,
  }));
}

export async function getGlobalStats() {
  const supabase = await createClient();
  const [{ count: visits }, { count: downloads }] = await Promise.all([
    supabase.from("app_visits").select("id", { count: "exact", head: true }),
    supabase.from("app_downloads").select("id", { count: "exact", head: true }),
  ]);

  return {
    visits: visits ?? 0,
    downloads: downloads ?? 0,
  };
}

export async function getAppById(id: string) {
  const supabase = await createClient();
  const [{ data: app, error: appError }, { data: stats, error: statError }] = await Promise.all([
    supabase.from("apps").select("*").eq("id", id).single(),
    supabase.from("app_stats").select("*").eq("app_id", id).single(),
  ]);

  if (appError) throw appError;
  if (statError && statError.code !== "PGRST116") throw statError;

  return {
    ...(app as VaultApp),
    total_visits: stats?.total_visits ?? 0,
    total_downloads: stats?.total_downloads ?? 0,
  };
}

export async function getCurrentUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return data.user;
}

export async function isAdmin(userId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("role").eq("id", userId).single();
  return data?.role === "admin";
}
