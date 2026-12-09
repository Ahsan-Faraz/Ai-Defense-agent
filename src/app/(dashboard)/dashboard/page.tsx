import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, Bot, Boxes, Gauge as GaugeIcon, Grid3x3, ShieldCheck } from "lucide-react";
import { AgentFeed } from "@/components/dashboard/agent-feed";
import { ThroughputChart } from "@/components/dashboard/charts";
import { DetectionsTable } from "@/components/dashboard/detections-table";
import { PageHeader, StatusChip } from "@/components/dashboard/page-header";
import { Panel, PeriodChip } from "@/components/dashboard/panel";
import { DotMatrix, Gauge, SpikeBars, SplitNumber } from "@/components/dashboard/viz";
import { blockedDaily, gaugeCards, severityLegend, severityMatrix } from "@/data/mock";

export const metadata: Metadata = { title: "Overview" };

const gaugeIcons = [ShieldCheck, Boxes, Bot];
const TARGET = 90;

const attention = [
  { n: 2, label: "critical incidents open", tone: "bg-critical", href: "/dashboard/runtime" },
  { n: 41, label: "agent actions awaiting approval", tone: "bg-high", href: "/dashboard/agents" },
  { n: 6, label: "models quarantined", tone: "bg-slate", href: "/dashboard/supply-chain" },
];

/**
 * Overview answers three questions, top to bottom:
 * 1. How protected are we?  2. What is happening?  3. What needs attention?
 */
export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <PageHeader href="/dashboard" actions={<StatusChip>Autonomous mode · active</StatusChip>} />

      {/* 0 — needs attention */}
      <section aria-label="Needs your attention" className="glass-card flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:gap-2 sm:p-2 sm:pl-5">
        <p className="shrink-0 text-sm font-medium text-fg sm:mr-3">Needs your attention</p>
        <div className="grid flex-1 gap-2 sm:flex sm:flex-wrap">
          {attention.map((a) => (
            <Link
              key={a.label}
              href={a.href}
              className="group flex items-center gap-2.5 rounded-lg border border-white/[0.09] bg-black/25 px-3 py-2 text-sm text-muted transition-colors hover:border-border-strong hover:text-fg"
            >
              <span className={`size-1.5 rounded-full ${a.tone}`} />
              <span className="font-medium text-fg tabular-nums">{a.n}</span> {a.label}
              <ArrowRight className="ml-auto size-3.5 text-subtle transition-transform group-hover:translate-x-0.5 sm:ml-1" />
            </Link>
          ))}
        </div>
      </section>

      {/* 1 — posture */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <Panel title="Threats blocked" icon={Activity}>
          <div className="px-5 pt-3">
            <p className="text-4xl font-medium tracking-[-0.04em] tabular-nums">12,847</p>
            <p className="mt-1 text-xs">
              <span className="text-ok">+12.4%</span> <span className="text-subtle">vs last week</span>
            </p>
          </div>
          <div className="mt-auto px-5 pt-6 pb-5">
            <SpikeBars data={blockedDaily.slice(-40)} highlightFrom={32} height={84} />
          </div>
        </Panel>

        {gaugeCards.map((g, i) => {
          const Icon = gaugeIcons[i];
          return (
            <Panel key={g.title} title={g.title} icon={Icon}>
              {/* colour has meaning: blue = on target, amber = below target */}
              <div className="flex flex-wrap gap-x-4 gap-y-1 px-5 pt-2 text-xs text-subtle">
                {g.stats.map(([v, l]) => (
                  <span key={l} className="flex items-center gap-1.5 whitespace-nowrap">
                    <span className="size-1 rounded-full bg-muted" />
                    <span className="text-fg">{v}</span> {l}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex justify-center px-6 pt-5">
                <Gauge
                  value={g.value}
                  color={g.value >= TARGET ? "var(--color-brand)" : "var(--color-high)"}
                  size={220}
                  label={
                    <>
                      <SplitNumber value={g.value} className="text-4xl" />
                      <span className={`text-xs ${g.value >= TARGET ? "text-subtle" : "text-high"}`}>
                        {g.value >= TARGET ? `On target (${TARGET}%)` : `Below ${TARGET}% target`}
                      </span>
                    </>
                  }
                />
              </div>
            </Panel>
          );
        })}
      </div>

      {/* 2 — activity */}
      <div className="grid gap-5 xl:grid-cols-12">
        <Panel title="Attack throughput" icon={GaugeIcon} className="xl:col-span-7" action={<PeriodChip>Jul – Dec 2026</PeriodChip>}>
          <div className="flex items-end justify-between px-5 pt-4">
            <div>
              <p className="text-xs text-subtle">Blocked share of malicious requests</p>
              <SplitNumber value={79.32} className="text-3xl" />
            </div>
            <div className="hidden gap-4 text-xs text-muted sm:flex">
              <span className="flex items-center gap-1.5"><span className="h-0.5 w-3 rounded bg-brand" />Blocked</span>
              <span className="flex items-center gap-1.5"><span className="h-0.5 w-3 rounded bg-slate" />Flagged</span>
              <span className="flex items-center gap-1.5"><span className="h-0.5 w-3 rounded bg-graphite" />Allowed</span>
            </div>
          </div>
          <div className="px-3 pt-2 pb-3">
            <ThroughputChart />
          </div>
        </Panel>

        <Panel title="Detections by severity" icon={Grid3x3} className="xl:col-span-5" action={<PeriodChip>6 months</PeriodChip>}>
          <div className="flex flex-1 items-center px-5 py-6">
            <DotMatrix columns={severityMatrix} colors={severityLegend.map((l) => l.color)} />
          </div>
          <div className="mt-auto grid grid-cols-4 gap-2 border-t border-border px-5 py-4">
            {severityLegend.map((l) => (
              <div key={l.label}>
                <p className="text-lg font-medium tabular-nums">{l.count}</p>
                <p className="flex items-center gap-1.5 text-xs text-subtle">
                  <span className="size-1.5 rounded-full" style={{ background: l.color }} />
                  {l.label}
                </p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* 3 — attention */}
      <div className="grid gap-5 xl:grid-cols-12">
        <DetectionsTable limit={5} className="xl:col-span-8" />
        <Panel title="What the agents did" icon={Bot} className="xl:col-span-4" action={<a href="/dashboard/agents" className="text-xs text-muted hover:text-fg">All</a>}>
          <div className="px-5 pt-5 pb-5">
            <AgentFeed limit={4} />
          </div>
        </Panel>
      </div>
    </div>
  );
}
