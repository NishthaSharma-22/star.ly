import Link from "next/link";

type SkillCardProps = {
  href: string;
  name: string;
  solved: number;
  total: number;
};

export function SkillCard({ href, name, solved, total }: SkillCardProps) {
  const percent = total === 0 ? 0 : Math.round((solved / total) * 100);

  return (
    <div className="flex w-full gap-2 px-2 py-2 odd:border border-dashed border-black even:bg-gray-100">
      <Link href={href} className="flex-1">
        <div>
          <h3 className="font-heading">{name}</h3>
          <span className="text-sm text-accent-foreground">
            {solved} of {total} solved
          </span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded border border-black bg-white">
          <div className="h-full bg-primary" style={{ width: `${percent}%` }} />
        </div>
      </Link>
    </div>
  );
}
