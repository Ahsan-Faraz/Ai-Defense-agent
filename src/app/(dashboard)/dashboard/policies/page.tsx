import type { Metadata } from "next";
import { PageHeader, StatTile } from "@/components/dashboard/page-header";
import { PolicyList } from "@/components/dashboard/policy-list";
import { policies } from "@/data/platform";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Policies" };

export default function PoliciesPage() {
  const enabled = policies.filter((p) => p.enabled).length;
  const hits = policies.reduce((s, p) => s + p.hits7d, 0);
  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <PageHeader
        href="/dashboard/policies"
        actions={<button className="rounded-md bg-fg px-4 py-2 text-sm font-medium text-bg hover:bg-white">New policy</button>}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Active policies" value={`${enabled} / ${policies.length}`} />
        <StatTile label="Policy hits (7d)" value={formatNumber(hits)} />
        <StatTile label="Auto-tuned this week" value={3} hint="By the Policy agent, all reversible" />
      </div>
      <PolicyList />
    </div>
  );
}
