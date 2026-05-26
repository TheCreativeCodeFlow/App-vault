"use client";

import { useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import type { VaultApp } from "@/lib/types";

type AdminPanelProps = {
  apps: VaultApp[];
  statsByApp: Record<string, { visits: number; downloads: number }>;
  globalStats: { visits: number; downloads: number };
};

const initialForm = {
  name: "",
  slug: "",
  app_type: "mobile",
  description: "",
  long_description: "",
  tech_stack: "",
  web_url: "",
  version: "",
};

export function AdminPanel({ apps, statsByApp, globalStats }: AdminPanelProps) {
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState(initialForm);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [editing, setEditing] = useState<string | null>(null);

  const uploadAndCreate = async () => {
    const supabase = createClient();
    let apkPath: string | null = null;

    if (selectedFile) {
      apkPath = `apks/${crypto.randomUUID()}-${selectedFile.name}`;
      const { error: uploadError } = await supabase.storage.from("apks").upload(apkPath, selectedFile);
      if (uploadError) throw uploadError;
    }

    const { error } = await supabase.from("apps").insert({
      name: form.name,
      slug: form.slug,
      app_type: form.app_type,
      description: form.description,
      long_description: form.long_description,
      tech_stack: form.tech_stack.split(",").map((tag) => tag.trim()).filter(Boolean),
      web_url: form.web_url || null,
      version: form.version || null,
      apk_path: apkPath,
      is_published: true,
    });
    if (error) throw error;
    window.location.reload();
  };

  const deleteApp = async (id: string) => {
    const supabase = createClient();
    await supabase.from("apps").delete().eq("id", id);
    window.location.reload();
  };

  const updateApp = async (id: string, patch: Partial<VaultApp>) => {
    const supabase = createClient();
    await supabase.from("apps").update(patch).eq("id", id);
    window.location.reload();
  };

  return (
    <section className="space-y-8">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <p className="text-sm text-slate-400">Global Visits</p>
          <p className="mt-1 text-2xl font-semibold text-slate-100">{globalStats.visits}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <p className="text-sm text-slate-400">Global Downloads</p>
          <p className="mt-1 text-2xl font-semibold text-slate-100">{globalStats.downloads}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <h2 className="text-xl font-semibold text-slate-100">Add Application</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <input className="rounded-lg border border-slate-700 bg-slate-950 p-2" placeholder="Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
          <input className="rounded-lg border border-slate-700 bg-slate-950 p-2" placeholder="Slug" value={form.slug} onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))} />
          <select className="rounded-lg border border-slate-700 bg-slate-950 p-2" value={form.app_type} onChange={(e) => setForm((p) => ({ ...p, app_type: e.target.value }))}>
            <option value="mobile">Mobile</option>
            <option value="web">Web</option>
          </select>
          <input className="rounded-lg border border-slate-700 bg-slate-950 p-2" placeholder="Version" value={form.version} onChange={(e) => setForm((p) => ({ ...p, version: e.target.value }))} />
          <input className="rounded-lg border border-slate-700 bg-slate-950 p-2 md:col-span-2" placeholder="Description" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />
          <textarea className="rounded-lg border border-slate-700 bg-slate-950 p-2 md:col-span-2" placeholder="Long description" value={form.long_description} onChange={(e) => setForm((p) => ({ ...p, long_description: e.target.value }))} />
          <input className="rounded-lg border border-slate-700 bg-slate-950 p-2 md:col-span-2" placeholder="Tech stack (comma-separated)" value={form.tech_stack} onChange={(e) => setForm((p) => ({ ...p, tech_stack: e.target.value }))} />
          <input className="rounded-lg border border-slate-700 bg-slate-950 p-2" placeholder="Web URL (optional)" value={form.web_url} onChange={(e) => setForm((p) => ({ ...p, web_url: e.target.value }))} />
          <input type="file" className="rounded-lg border border-slate-700 bg-slate-950 p-2" onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)} />
        </div>
        <button
          disabled={isPending}
          className="mt-4 rounded-lg bg-blue-500 px-4 py-2 font-medium text-slate-950"
          onClick={() => startTransition(() => uploadAndCreate())}
        >
          {isPending ? "Saving..." : "Save App"}
        </button>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <h2 className="text-xl font-semibold text-slate-100">Manage Applications</h2>
        <div className="mt-4 space-y-3">
          {apps.map((app) => (
            <div key={app.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 p-3">
              <div>
                <p className="text-slate-100">{app.name}</p>
                <p className="text-xs text-slate-400">/{app.slug}</p>
                <p className="text-xs text-slate-500">
                  Visits {statsByApp[app.id]?.visits ?? 0} • Downloads {statsByApp[app.id]?.downloads ?? 0}
                </p>
                {editing === app.id ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      className="rounded-md border border-slate-600 px-2 py-1 text-xs text-slate-200"
                      onClick={() => updateApp(app.id, { is_published: !app.is_published })}
                    >
                      Toggle Publish
                    </button>
                    <button
                      className="rounded-md border border-slate-600 px-2 py-1 text-xs text-slate-200"
                      onClick={() => updateApp(app.id, { updated_at: new Date().toISOString() })}
                    >
                      Save Metadata
                    </button>
                  </div>
                ) : null}
              </div>
              <div className="flex gap-2">
                <button className="rounded-lg border border-slate-600 px-3 py-2 text-slate-200" onClick={() => setEditing(editing === app.id ? null : app.id)}>
                  {editing === app.id ? "Close" : "Edit"}
                </button>
                <button className="rounded-lg border border-red-500/60 px-3 py-2 text-red-300" onClick={() => deleteApp(app.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
