import type { Metadata } from "next";
import { ImportWorkbench } from "@/components/ImportWorkbench";

export const metadata: Metadata = {
  title: "Bulk Import — Startup Signal Radar",
};

export default function ImportPage() {
  return <ImportWorkbench />;
}
