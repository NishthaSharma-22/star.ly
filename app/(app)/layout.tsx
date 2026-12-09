import Navbar from "@/components/LandingPageUI/Navbar";
import { Suspense } from "react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col mb-5">
      <Suspense fallback={<div className="h-16 bg-secondary" />}>
        <Navbar />
      </Suspense>
      <main className="flex flex-1 flex-col sm:mx-auto">
        {children}
      </main>
    </div>
  );
}
