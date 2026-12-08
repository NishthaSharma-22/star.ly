import Link from "next/link";

export default function PracticeChooser(){
    return (
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6">
        <p className="text-center text-xl text-accent-foreground pb-5 tracking-wide">
          Choose your track
        </p>
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="px-8 py-15 text-center border border-b-10 border-black rounded-xl text-2xl tracking-wide hover:translate-y-0.5 transition hover:cursor-pointer hover:border-b-4">
            <Link href="/practice/sat">SAT Math</Link>
          </div>
          <div className="px-8 py-15 text-center border border-b-10 border-black rounded-xl text-2xl tracking-wide hover:translate-y-0.5 transition hover:cursor-pointer hover:border-b-4">
            <Link href="/practice/act">ACT Math</Link>
          </div>
        </div>
      </main>
    );
}