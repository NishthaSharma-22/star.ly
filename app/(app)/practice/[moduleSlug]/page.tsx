import Loading from "@/components/AppUI/Loading";
import { SkillCard } from "@/components/Practice/SkillCard";
import { requireSession } from "@/lib/auth-utils";
import { getModuleOverview } from "@/lib/practice";
import { TRACK_TITLES } from "@/lib/tracks";
import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type PageProps = {
  params: Promise<{ moduleSlug: string }>;
};

async function ModuleContent({ params }: PageProps) {
  const { user } = await requireSession();
  const { moduleSlug } = await params;
  const overview = await getModuleOverview(moduleSlug, user.id);
  if (!overview) notFound();

  return (
    <>
      <div className="mt-10">
        <Link
          href={`/practice/${overview.track}`}
          className="text-sm underline flex items-center gap-1 my-2"
        >
          <ArrowLeftIcon size={20} />
          Back to {TRACK_TITLES[overview.track]}
        </Link>
        <h1 className="text-xl text-center">{overview.name}</h1>
        {/* <p className="text-sm text-accent-foreground">{overview.description}</p> */}
      </div>

      {overview.skills.length > 0 ? (
        <div className="flex flex-col gap-4 odd:bg-yellow-500">
          {overview.skills.map((skill) => (
            <SkillCard
              key={skill.slug}
              href={`/practice/${moduleSlug}/${skill.slug}`}
              name={skill.name}
              solved={skill.solved}
              total={skill.total}
            />
          ))}
        </div>
      ) : (
        <p>No problems in this module yet! Check back soon</p>
      )}
    </>
  );
}

export default function ModulePage({ params }: PageProps) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-4">
      <Suspense fallback={<Loading />}>
        <ModuleContent params={params} />
      </Suspense>
    </main>
  );
}
