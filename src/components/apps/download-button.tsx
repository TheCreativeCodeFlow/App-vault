"use client";

import { useState } from "react";
import { Check, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type DownloadButtonProps = {
  appId: string;
  disabled?: boolean;
};

export function DownloadButton({ appId, disabled }: DownloadButtonProps) {
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");

  return (
    <button
      disabled={disabled || state === "loading"}
      className={cn(
        "inline-flex min-w-[140px] items-center justify-center rounded-xl px-4 py-2 font-medium transition",
        state === "idle" && "bg-blue-500 text-slate-950 hover:bg-blue-400",
        state === "loading" && "animate-pulse bg-blue-400 text-slate-950",
        state === "success" && "bg-emerald-500 text-slate-950",
        (disabled || state === "loading") && "cursor-not-allowed",
      )}
      onClick={async () => {
        setState("loading");
        try {
          const res = await fetch(`/api/apps/${appId}/download`, { method: "POST" });
          if (!res.ok) throw new Error("Failed");
          const data = (await res.json()) as { signedUrl: string };
          window.location.href = data.signedUrl;
          setState("success");
          setTimeout(() => setState("idle"), 1200);
        } catch {
          setState("idle");
        }
      }}
    >
      {state === "idle" && "Download APK"}
      {state === "loading" && <LoaderCircle className="h-5 w-5 animate-spin" />}
      {state === "success" && <Check className="h-5 w-5" />}
    </button>
  );
}
