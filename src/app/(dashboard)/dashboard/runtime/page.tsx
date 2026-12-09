import type { Metadata } from "next";
import { Activity } from "lucide-react";
import { AttacksByHour } from "@/components/dashboard/charts";
import { PageHeader, StatTile, StatusChip } from "@/components/dashboard/page-header";
import { RuntimeDetections } from "@/components/dashboard/runtime-detections";
import { Card, CardHeader } from "@/components/ui/card";

export const metadata: Metadata = { title: "Runtime Protection" };

export default function RuntimePage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <PageHeader href="/dashboard/runtime" actions={<StatusChip>Inline mode · 14 apps</StatusChip>} />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Requests inspected (24h)" value="2.42M" hint="1,204 req/s peak" />
        <StatTile label="Blocked" value="12,847" hint="0.53% of traffic" />
        <StatTile label="False-positive rate" value="0.04%" hint="Analyst-confirmed, last 30 days" />
      </div>
      <Card>
        <CardHeader title="Attacks by hour (24h)" icon={<Activity className="size-4" />} />
        <div className="p-4"><AttacksByHour /></div>
      </Card>
      <RuntimeDetections />
    </div>
  );
}
