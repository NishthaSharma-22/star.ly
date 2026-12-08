import { ModuleCard } from "@/components/Dashboard/ModuleCard";
import { StatCard } from "@/components/Dashboard/StatCard";
import { UpNextCard } from "@/components/Dashboard/UpNextCard";
import { requireSession } from "@/lib/auth-utils";
import { getDashboard } from "@/lib/dashboard";
import { getSolvedCount, hasAttemptedTrack } from "@/lib/progress";
import type { Track } from "@/db/schema";
import Link from "next/link";
import { Suspense } from "react";
import Loading from "@/components/AppUI/Loading";

const COURSES: { track: Track; title: string }[] = [
  { track: "sat", title: "SAT Math" },
  { track: "act", title: "ACT Math" },
];

async function TrackSection({
  userId,
  track,
  title,
}: {
  userId: string;
  track: Track;
  title: string;
}) {
  const [solved, dashboard] = await Promise.all([
    getSolvedCount(userId, track),
    getDashboard(userId, track),
  ]);

  return (
    <section
      aria-labelledby={`${track}-heading`}
      className="flex flex-col gap-4"
    >
      <h2 id={`${track}-heading`} className="text-xl font-semibold mt-5">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard label="Problems Solved" value={solved} />
        <div className="col-span-2 sm:col-span-1">
          {dashboard.upNext ? <UpNextCard {...dashboard.upNext} /> : null}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-1">
        {dashboard.modules.map((module) => (
          <ModuleCard key={module.slug} module={module} />
        ))}
      </div>
    </section>
  );
}

async function DashboardContent() {
  const { user } = await requireSession();
  const started = await Promise.all(
    COURSES.map((c) => hasAttemptedTrack(user.id, c.track)),
  );
  const active = COURSES.filter((_, i) => started[i]);

  return (
    <>
      <h1 className="text-2xl font-semibold mt-5">
        Hi, {user.name.toUpperCase()}
      </h1>
      <hr />
      {active.length > 0 ? (
        active.map((c) => (
          <TrackSection key={c.track} userId={user.id} {...c} />
        ))
      ) : (
        <p className="mt-5">
          You haven&apos;t started yet.{" "}
          <Link href="/practice" className="underline">
            Start practicing
          </Link>
        </p>
      )}
    </>
  );
}

export default function DashboardPage() {
  return (
    <main className="px-4 mx-auto w-full max-w-5xl">
      <Suspense fallback={<Loading />}>
        <DashboardContent />
      </Suspense>
    </main>
  );
}
