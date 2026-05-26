"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import type { VaultApp } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

type AppCardProps = {
  app: VaultApp & { total_visits: number; total_downloads: number };
  isAuthenticated: boolean;
};

export function AppCard({ app, isAuthenticated }: AppCardProps) {
  const badge = useMemo(() => (app.app_type === "mobile" ? "Mobile" : "Web"), [app.app_type]);

  return (
    <article className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-4 transition hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-glow">
      <div className="relative h-44 overflow-hidden rounded-xl bg-slate-800">
        {app.preview_image_url ? (
          <Image src={app.preview_image_url} alt={app.name} fill className="object-cover transition duration-300 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-400">No Preview</div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-100">{app.name}</h3>
        <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">{badge}</span>
      </div>

      <p className="mt-2 line-clamp-2 text-sm text-slate-400">{app.description}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {app.tech_stack.map((tag) => (
          <span key={tag} className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-300">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
        <span>Visits {formatNumber(app.total_visits)}</span>
        <span>Downloads {formatNumber(app.total_downloads)}</span>
      </div>

      <div className="relative mt-4 flex gap-2">
        {!isAuthenticated && <div className="pointer-events-none absolute inset-0 rounded-xl bg-slate-900/55 backdrop-blur-[1px]" />}
        <Link
          href={isAuthenticated ? `/apps/${app.id}` : "#"}
          className="flex-1 rounded-xl bg-blue-500 px-3 py-2 text-center text-sm font-medium text-slate-950 transition hover:bg-blue-400 disabled:pointer-events-none"
          aria-disabled={!isAuthenticated}
          title={isAuthenticated ? "Open details" : "Login to access"}
        >
          {isAuthenticated ? "Open" : "🔒 Locked"}
        </Link>
        <button
          disabled
          className="flex-1 rounded-xl border border-slate-700 px-3 py-2 text-sm text-slate-300"
          title={isAuthenticated ? "Use detail page" : "Login to access"}
        >
          {isAuthenticated ? "Download" : "🔒 Locked"}
        </button>
      </div>
    </article>
  );
}
