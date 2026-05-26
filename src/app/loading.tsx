import { AppGridSkeleton } from "@/components/landing/app-grid-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl space-y-6 p-6 md:p-10">
      <Skeleton className="h-64 w-full rounded-3xl" />
      <div className="grid gap-3 md:grid-cols-3">
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-28 w-full" />
      </div>
      <AppGridSkeleton />
    </main>
  );
}
