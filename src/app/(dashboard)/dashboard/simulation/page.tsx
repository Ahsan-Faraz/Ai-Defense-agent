import type { Metadata } from "next";
import { Crosshair, Target } from "lucide-react";
import { BarList } from "@/components/dashboard/charts";
import { PageHeader, StatTile } from "@/components/dashboard/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { campaigns } from "@/data/platform";
import { techniqueCoverage } from "@/data/platform";
import { formatNumber, cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Attack Simulation" };

const statusTone = {
  running: "text-brand-light",
  completed: "text-muted",
  scheduled: "text-subtle",
} as const;

export default function SimulationPage() {
  const totalAttempts = campaigns.reduce((s, c) => s + c.attempts, 0);
  const totalBypassed = campaigns.reduce((s, c) => s + c.bypassed, 0);

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <PageHeader
        href="/dashboard/simulation"
        actions={
          <button className="rounded-md bg-fg px-4 py-2 text-sm font-medium text-bg hover:bg-white">New campaign</button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Attacks simulated (7d)" value={formatNumber(totalAttempts)} />
        <StatTile label="Bypasses found" value={totalBypassed} hint="Converted into new detections" tone="text-high" />
        <StatTile label="Resilience score" value="98.4%" hint="Attacks stopped by guardrails" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card className="overflow-hidden">
          <CardHeader title="Red-team campaigns" icon={<Crosshair className="size-4" />} />
          <table className="w-full table-fixed text-left text-sm">
            <thead className="text-xs tracking-wider text-subtle uppercase">
              <tr className="border-b border-border">
                <th className="w-[38%] px-5 py-2.5 font-medium">Campaign</th>
                <th className="hidden w-[22%] px-3 py-2.5 font-medium 2xl:table-cell">Technique</th>
                <th className="hidden w-[14%] px-3 py-2.5 font-medium sm:table-cell">Attempts</th>
                <th className="w-[14%] px-3 py-2.5 font-medium">Bypassed</th>
                <th className="w-[24%] px-3 py-2.5 pr-5 font-medium">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {campaigns.map((c) => (
                <tr key={c.id} className="hover:bg-surface-2/50">
                  <td className="px-5 py-3">
                    <p className="truncate text-fg">{c.name}</p>
                    <p className={cn("truncate text-xs capitalize", statusTone[c.status])}>
                      {c.id} · {c.status} · <span className="font-mono normal-case">{c.target}</span>
                    </p>
                  </td>
                  <td className="hidden truncate px-3 py-3 text-muted 2xl:table-cell">{c.technique}</td>
                  <td className="hidden px-3 py-3 font-mono text-xs sm:table-cell">{formatNumber(c.attempts)}</td>
                  <td className={cn("px-3 py-3 font-mono text-xs", c.bypassed > 0 ? "text-high" : "text-subtle")}>{c.bypassed}</td>
                  <td className="px-3 py-3 pr-5">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                        <div className="h-full rounded-full bg-brand" style={{ width: `${c.progress}%` }} />
                      </div>
                      <span className="w-9 shrink-0 text-right font-mono text-xs text-subtle">{c.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card>
          <CardHeader title="Technique coverage" icon={<Target className="size-4" />} />
          <div className="p-5">
            <BarList data={techniqueCoverage} suffix="%" />
            <p className="mt-5 text-xs text-subtle">Share of known MITRE ATLAS sub-techniques exercised in the last 30 days.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
