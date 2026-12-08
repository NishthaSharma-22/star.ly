import Loading from "@/components/AppUI/Loading";
import { ProblemForm } from "@/components/Practice/ProblemForm";
import { requireSession } from "@/lib/auth-utils";
import { DIFFICULTY_LABELS } from "@/lib/difficulty";
import { getNextProblem, getSkill } from "@/lib/practice";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type PageProps = {
  params: Promise<{ moduleSlug: string; skillSlug: string }>;
};

async function PracticeContent({ params }: PageProps) {
  await requireSession();

  const { moduleSlug, skillSlug } = await params;
  const skill = await getSkill(moduleSlug, skillSlug);
  if (!skill) notFound();

  const { user } = await requireSession();

  const problem = await getNextProblem(skill.skillId, user.id);

  return (
    <div className="">
      <div className="mt-3 mb-15">
        <p className="text-sm">{skill.moduleName}</p>
        <h1 className="text-xl">{skill.skillName}</h1>
      </div>
      {problem ? (
        <>
          <span
            className={`px-3 py-1 rounded-full text-sm w-fit font-medium select-none ${
              problem.difficulty === "easy"
                ? "bg-green-100"
                : problem.difficulty === "medium"
                  ? "bg-yellow-100"
                  : "bg-red-100"
            }`}
          >
            {DIFFICULTY_LABELS[problem.difficulty]}
          </span>
          <div className="mt-5">
            <ProblemForm key={problem.id} problem={problem} />
          </div>
        </>
      ) : (
        <p>No problems for this skill yet. Check back soon.</p>
      )}
    </div>
  );
}

export default function PracticePage({ params }: PageProps) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-4">
      <Suspense fallback={<Loading />}>
        <PracticeContent params={params} />
      </Suspense>
    </main>
  );
}
