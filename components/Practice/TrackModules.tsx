import Link from "next/link";
import { requireSession } from "@/lib/auth-utils";
import { getModulesByTrack } from "@/lib/practice";
import type { Track } from "@/db/schema";

const TITLES = {
    sat: "SAT Math",
    act: "ACT Math",
}

export async function TrackModules({ track }: { track: Track }) {
  await requireSession();
  const mods = await getModulesByTrack(track);

    return (
        <>
        <h1 className="text-xl">{TITLES[track]}</h1>
        {mods.length >0 ?(
            <div>
                {mods.map((m)=>(
                    <Link key={m.slug} href={`/practice/${m.slug}`}>
                        <p>{m.name}</p>
                        <p>{m.description}</p>
                    </Link>
                ))}
            </div>
        ):(
            <p>No problems here yet! Check back soon!</p>
        )}
        </>
    )
}