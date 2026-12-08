import Loading from "@/components/AppUI/Loading";
import { TrackModules } from "@/components/Practice/TrackModules";
import { Suspense } from "react";

export default function SATPage() {
  return (
    <main>
      <Suspense fallback={<Loading />}>
        <TrackModules track="sat" />
      </Suspense>
    </main>
  );
}
