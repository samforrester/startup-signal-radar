import { Suspense } from "react";
import type { Metadata } from "next";
import { AccountWorkspace } from "@/components/AccountWorkspace";
import { CARDBOARD, getAccount } from "@/lib/accounts";
import { getMotionDoc } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const account = getAccount(slug);
  return { title: `${account.name} — Startup Signal Radar` };
}

export default async function AccountPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "cardboard") {
    return (
      <Suspense>
        <AccountWorkspace account={{ ...CARDBOARD, source: "seed" }} />
      </Suspense>
    );
  }

  // Prefer the persisted AI-generated motion from Neon when available.
  const doc = await getMotionDoc(slug);
  const account = doc?.account ?? getAccount(slug);

  return (
    <Suspense>
      <AccountWorkspace account={account} motion={doc?.motion ?? null} />
    </Suspense>
  );
}
