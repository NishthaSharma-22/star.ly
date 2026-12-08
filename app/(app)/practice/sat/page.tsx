import { TrackModules } from "@/components/Practice/TrackModules";
import { Suspense } from "react";

export default function SATPage(){
    return(
        <main>
            <Suspense fallback={<p>Loading...</p>}>
                <TrackModules track="sat" />
            </Suspense>
        </main>
    )
}