import Link from "next/link";

const TRACKS = [
  { href: "/practice/sat", label: "SAT Math" },
  { href: "/practice/act", label: "ACT Math" },
];

export default function PracticeChooser() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 px-4 py-6 sm:justify-center sm:gap-6">
      <h1 className="pb-5 text-center text-xl tracking-wide text-accent-foreground">
        Choose your track
      </h1>
      <div className="grid gap-5 sm:grid-cols-2">
        {TRACKS.map((track) => (
          <Link
            key={track.href}
            href={track.href}
            className="block rounded-xl border border-black px-8 py-15 text-center text-2xl tracking-wide shadow-[0_10px_0_0_black] transition hover:translate-y-1.5 hover:shadow-[0_4px_0_0_black] sm:px-5 sm:py-6"
          >
            {track.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
