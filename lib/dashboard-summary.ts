export type SkillRow = {
  moduleSlug: string;
  moduleName: string;
  moduleDescription: string;
  skillSlug: string;
  skillName: string;
  total: number;
  solved: number;
};

export type DashboardModule = {
  slug: string;
  name: string;
  description: string;
  total: number;
  solved: number;
  progress: number;
};

export type UpNext = {
  topic: string;
  moduleName: string;
  href: string;
};

export type LastSkill = { moduleSlug: string; skillSlug: string };

export type DashboardSummary = {
  modules: DashboardModule[];
  upNext: UpNext | null;
};

export function summarizeDashboard(
  rows: SkillRow[],
  lastSkill: LastSkill | null = null,
): DashboardSummary {
  const playable = rows.filter((row) => row.total > 0);
  const byModule = new Map<string, DashboardModule>();

  for (const row of playable) {
    const mod = byModule.get(row.moduleSlug) ?? {
      slug: row.moduleSlug,
      name: row.moduleName,
      description: row.moduleDescription,
      total: 0,
      solved: 0,
      progress: 0,
    };
    mod.total += row.total;
    mod.solved += row.solved;
    byModule.set(row.moduleSlug, mod);
  }
  let start = lastSkill
    ? playable.findIndex(
        (r) =>
          r.moduleSlug === lastSkill.moduleSlug &&
          r.skillSlug === lastSkill.skillSlug,
      )
    : 0;
  if (start === -1) start = 0;

  let upNext: UpNext | null = null;
  for (let k = 0; k < playable.length; k++) {
    const row = playable[(start + k) % playable.length];
    if (row.solved < row.total) {
      upNext = {
        topic: row.skillName,
        moduleName: row.moduleName,
        href: `/practice/${row.moduleSlug}/${row.skillSlug}`,
      };
      break;
    }
  }

  const modules = [...byModule.values()].map((mod) => ({
    ...mod,
    progress: Math.min(100, Math.round((mod.solved / mod.total) * 100)),
  }));

  return { modules, upNext };
}
