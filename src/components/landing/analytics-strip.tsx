"use client";

import { useEffect, useState } from "react";
import { formatNumber } from "@/lib/utils";

type AnalyticsStripProps = {
  totalApps: number;
  totalVisits: number;
  totalDownloads: number;
};

function useAnimatedCounter(target: number) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 700;

    const frame = (ts: number) => {
      const p = Math.min((ts - start) / duration, 1);
      setValue(Math.floor(target * p));
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [target]);

  return value;
}

export function AnalyticsStrip({ totalApps, totalVisits, totalDownloads }: AnalyticsStripProps) {
  const apps = useAnimatedCounter(totalApps);
  const visits = useAnimatedCounter(totalVisits);
  const downloads = useAnimatedCounter(totalDownloads);

  return (
    <section className="grid gap-3 md:grid-cols-3">
      {[
        ["Applications", apps],
        ["Total Visits", visits],
        ["Total Downloads", downloads],
      ].map(([label, value]) => (
        <div key={String(label)} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-100">{formatNumber(Number(value))}</p>
        </div>
      ))}
    </section>
  );
}
