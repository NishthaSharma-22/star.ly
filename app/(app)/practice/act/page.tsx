import { TrackModules } from "@/components/Practice/TrackModules";
import { Suspense } from "react";

export default function ACTPage(){
    return(
        <main>
            <Suspense fallback={<p>Loading...</p>}>
                <TrackModules track="act" />
            </Suspense>
        </main>
    )
}