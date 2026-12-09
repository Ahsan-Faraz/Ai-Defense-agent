import type { Metadata } from "next";
import { PageHeader, StatTile } from "@/components/dashboard/page-header";
import { ScanExplorer } from "@/components/dashboard/scan-explorer";

export const metadata: Metadata = { title: "Supply Chain" };

export default function SupplyChainPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <PageHeader href="/dashboard/supply-chain" />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Models scanned" value={350} hint="Across 4 registries" />
        <StatTile label="Compliant" value="98%" hint="Policy: no unsafe deserialization" />
        <StatTile label="Quarantined" value={6} hint="Blocked from deployment" tone="text-critical" />
      </div>
      <ScanExplorer />
    </div>
  );
}
