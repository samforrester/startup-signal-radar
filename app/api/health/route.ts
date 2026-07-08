import { NextResponse } from "next/server";
import { getCapabilities } from "@/lib/capabilities";

export async function GET() {
  const capabilities = getCapabilities();
  console.log("[api:health] check", capabilities);
  return NextResponse.json({
    status: "ok",
    app: "Startup Signal Radar",
    capabilities,
  });
}
