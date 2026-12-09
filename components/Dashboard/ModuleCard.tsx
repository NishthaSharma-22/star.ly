import type { DashboardModule } from "@/lib/dashboard-summary";
import Link from "next/link";

export function ModuleCard({ module }: { module: DashboardModule }) {
  return (
    <div className="flex w-full max-w-xl mx-auto flex-col gap-3 p-4 border border-black rounded-lg shadow-[0_4px_0_0_black] transition hover:bg-muted hover:shadow-[0_2px_0_0_black] hover:translate-y-0.5">
      <Link href={`/practice/${module.slug}`}>
        <div className="flex gap-2 items-center">
          <h3 className="font-semibold">{module.name}</h3>
          <span className="text-sm text-muted-foreground">
            {module.progress}%
          </span>
          {/* <p className="text-sm text-muted-foreground">{module.description}</p> */}
        </div>
        <div
          role="progressbar"
          aria-valuenow={module.progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${module.name} progress`}
          className="h-2 mt-1 bg-muted rounded"
        >
          <div
            className="h-2 rounded bg-primary"
            style={{ width: `${module.progress}%` }}
          />{" "}
        </div>
      </Link>
    </div>
  );
}
