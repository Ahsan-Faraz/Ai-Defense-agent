import type { Metadata } from "next";
import { AssetsTable } from "@/components/dashboard/assets-table";
import { PageHeader, StatTile } from "@/components/dashboard/page-header";
import { assets } from "@/data/platform";

export const metadata: Metadata = { title: "Discovery" };

export default function DiscoveryPage() {
  const unprotected = assets.filter((a) => !a.protected).length;
  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <PageHeader href="/dashboard/discovery" />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Discovered assets" value={621} hint="+14 this week" />
        <StatTile label="Shadow AI found" value={23} hint="Unregistered apps calling LLM APIs" />
        <StatTile label="Unprotected" value={unprotected} hint="No runtime guardrails" tone="text-critical" />
      </div>
      <AssetsTable />
    </div>
  );
}
