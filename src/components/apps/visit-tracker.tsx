"use client";

import { useEffect } from "react";

type VisitTrackerProps = {
  appId: string;
};

export function VisitTracker({ appId }: VisitTrackerProps) {
  useEffect(() => {
    fetch(`/api/apps/${appId}/visit`, { method: "POST" }).catch(() => undefined);
  }, [appId]);

  return null;
}
