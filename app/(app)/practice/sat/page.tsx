import { TrackModules } from "@/components/Practice/TrackModules";
import { Suspense } from "react";

export default function SATPage() {
  return (
    <main>
      <Suspense fallback={<div className="text-center mt-20">Loading...</div>}>
        <TrackModules track="sat" />
      </Suspense>
    </main>
  );
}
