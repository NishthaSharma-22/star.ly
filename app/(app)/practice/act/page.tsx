import Loading from "@/components/AppUI/Loading";
import { TrackModules } from "@/components/Practice/TrackModules";
import { Suspense } from "react";

export default function ACTPage() {
  return (
    <main>
      <Suspense fallback={<Loading />}>
        <TrackModules track="act" />
      </Suspense>
    </main>
  );
}
