import { ExternalLink } from "lucide-react";
import Link from "next/link";

export function UpNextCard({
  topic,
  moduleName,
  href,
}: {
  topic: string;
  moduleName: string;
  href: string;
}) {
  return (
    <div className="p-3 h-full w-full border border-dashed border-black/40">
      <Link href={href}>
        <p className="text-sm">Up Next - {moduleName}</p>
        <span className="flex items-center gap-1">
          <p className="text-xl">{topic}</p>
          <ExternalLink size={20} />
        </span>
      </Link>
    </div>
  );
}
