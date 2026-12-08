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
    <div className="p-3 h-full w-full border border-black border-dashed">
      <Link href={href}>
        <p className="text-sm">Up Next - {moduleName}</p>
        <p className="text-xl">{topic}</p>
        <ExternalLink />
      </Link>
    </div>
  );
}
