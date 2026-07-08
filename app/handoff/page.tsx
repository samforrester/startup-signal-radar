import type { Metadata } from "next";
import { Suspense } from "react";
import { HandoffView } from "@/components/HandoffView";

export const metadata: Metadata = {
  title: "AE Handoff — Startup Signal Radar",
};

export default function HandoffPage() {
  return (
    <Suspense>
      <HandoffView />
    </Suspense>
  );
}
