import { Suspense } from "react";
import type { Metadata } from "next";
import { AccountWorkspace } from "@/components/AccountWorkspace";
import { getAccount } from "@/lib/accounts";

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
  const account = getAccount(slug);

  return (
    <Suspense>
      <AccountWorkspace account={account} />
    </Suspense>
  );
}
