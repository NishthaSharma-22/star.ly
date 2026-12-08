import { and, countDistinct, eq } from "drizzle-orm";
import { db } from "@/db";
import { attempts } from "@/db/schema";
// import { DIFFICULTIES, type Difficulty } from "@/lib/difficulty";

export async function getSolvedCount(userId: string): Promise<number> {
  const [row] = await db
    .select({ solved: countDistinct(attempts.problemId) })
    .from(attempts)
    .where(and(eq(attempts.userId, userId), eq(attempts.isCorrect, true)));

  return Number(row?.solved ?? 0);
}

// export type DifficultyCounts = Record<
//   Difficulty,
//   { total: number; solved: number }
// >;

// export async function getDifficultyBreakdown(
//   skillId: string,
//   userId: string,
// ): Promise<DifficultyCounts> {
//   const [totals, solved] = await Promise.all([
//     db
//       .select({ difficulty: problems.difficulty, total: count() })
//       .from(problems)
//       .where(
//         and(eq(problems.skillId, skillId), eq(problems.status, "published")),
//       )
//       .groupBy(problems.difficulty),
//     db
//       .select({
//         difficulty: problems.difficulty,
//         solved: countDistinct(attempts.problemId),
//       })
//       .from(attempts)
//       .innerJoin(problems, eq(attempts.problemId, problems.id))
//       .where(
//         and(
//           eq(attempts.userId, userId),
//           eq(attempts.isCorrect, true),
//           eq(problems.skillId, skillId),
//           eq(problems.status, "published"),
//         ),
//       )
//       .groupBy(problems.difficulty),
//   ]);

//   const result = {} as DifficultyCounts;
//   for (const d of DIFFICULTIES) {
//     result[d] = {
//       total: Number(totals.find((r) => r.difficulty === d)?.total ?? 0),
//       solved: Number(solved.find((r) => r.difficulty === d)?.solved ?? 0),
//     };
//   }
//   return result;
// }
