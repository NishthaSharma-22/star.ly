import Link from "next/link";
import { requireSession } from "@/lib/auth-utils";
import { getModulesByTrack } from "@/lib/practice";
import type { Track } from "@/db/schema";
import { ArrowLeftIcon } from "lucide-react";

const TITLES = {
  sat: "SAT Math",
  act: "ACT Math",
};

export async function TrackModules({ track }: { track: Track }) {
  await requireSession();
  const mods = await getModulesByTrack(track);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 mt-20">
        <Link href="/dashboard" className="underline flex items-center gap-1">
        <ArrowLeftIcon size={20} />
        Back to home</Link>
      <p className="pb-5 text-center text-3xl tracking-wide text-accent-foreground">
        {TITLES[track]}
      </p>

      {mods.length > 0 ? (
        <div className="grid gap-7 sm:grid-cols-2 mt-5">
          {mods.map((m) => (
            <Link
              key={m.slug}
              href={`/practice/${m.slug}`}
              className="rounded-xl border border-b-10 border-black px-8 py-10 text-center transition hover:translate-y-0.5 hover:border-b-4"
            >
              <p className="text-2xl tracking-wide">{m.name}</p>
              <p className="mt-2 text-sm text-accent-foreground">
                {m.description}
              </p>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-center">No problems here yet! Check back soon!</p>
      )}
    </main>
  );
}