import type { Metadata } from "next";
import { Bot, History } from "lucide-react";
import { StackedBars } from "@/components/dashboard/charts";
import { PageHeader, StatusChip } from "@/components/dashboard/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { agentActionsByDay, defenseAgents } from "@/data/platform";
import { palette } from "@/lib/palette";
import { compactNumber, cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Defense Agents" };

const statusStyle = {
  active: "bg-ok",
  learning: "bg-brand",
  idle: "bg-slate",
} as const;

export default function AgentsPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <PageHeader href="/dashboard/agents" actions={<StatusChip>6 / 6 agents online</StatusChip>} />

      <Card className="overflow-hidden">
        <CardHeader title="Agents" icon={<Bot className="size-4" />} />
        <table className="w-full table-fixed text-left text-sm">
          <thead className="text-xs text-subtle">
            <tr className="border-b border-border">
              <th className="w-[44%] px-5 py-2.5 font-medium sm:w-[30%]">Agent</th>
              <th className="hidden px-3 py-2.5 font-medium lg:table-cell">Last action</th>
              <th className="w-[28%] px-3 py-2.5 font-medium sm:w-[14%]">Actions today</th>
              <th className="w-[28%] px-3 py-2.5 pr-5 font-medium sm:w-[16%]">Autonomy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {defenseAgents.map((a) => (
              <tr key={a.name} className="hover:bg-white/[0.02]">
                <td className="px-5 py-3.5">
                  <p className="flex items-center gap-2 font-medium text-fg">
                    <span className={cn("size-1.5 shrink-0 rounded-full", statusStyle[a.status])} aria-label={a.status} />
                    <span className="truncate">{a.name}</span>
                  </p>
                  <p className="truncate pl-3.5 text-xs text-subtle">{a.role}</p>
                </td>
                <td className="hidden truncate px-3 py-3.5 text-muted lg:table-cell">{a.lastAction}</td>
                <td className="px-3 py-3.5 font-mono text-sm tabular-nums">{compactNumber(a.actionsToday)}</td>
                <td className="px-3 py-3.5 pr-5">
                  <div className="flex items-center gap-2">
                    <div className="hidden h-1.5 w-full max-w-20 overflow-hidden rounded-full bg-border sm:block">
                      <div className="h-full rounded-full bg-brand" style={{ width: `${a.autonomy}%` }} />
                    </div>
                    <span className="font-mono text-sm tabular-nums">{a.autonomy}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card>
        <CardHeader title="Autonomous vs. human-approved actions" icon={<History className="size-4" />} />
        <div className="p-4">
          <StackedBars
            data={agentActionsByDay}
            keys={[
              { key: "auto", label: "Autonomous", color: palette.brand },
              { key: "human", label: "Human-approved", color: palette.silver },
            ]}
          />
        </div>
      </Card>
    </div>
  );
}
