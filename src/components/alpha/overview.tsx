"use client";

import Link from "next/link";
import { Activity, ArrowRight, Ban, BellRing, ChevronRight, Clock3, FolderKanban, Radar, ShieldCheck, Sparkles, Swords, Timer } from "lucide-react";
import { AlertActivityChart } from "@/components/alpha/activity-chart";
import { AgentStatus } from "@/components/alpha/live";
import { BigStat, Donut, Legend, PageTitle, SeverityTag, VerdictTag, Widget, WidgetLink } from "@/components/alpha/ui";
import {
  assessmentInfo,
  campaign,
  campaignTotals,
  outcomeInfo,
  responseTimes,
  ruleInfo,
  severityInfo,
  type Assessment,
  type Outcome,
  type RuleId,
} from "@/data/alpha";
import { ago, clock, useAlpha } from "@/hooks/use-alpha";
import { cn, formatNumber } from "@/lib/utils";

const detectorColors = ["#5b7cfa", "#b4c3fb", "#c5c8cd", "#7d828a", "#4a4e55"];

export function OverviewView() {
  const s = useAlpha();
  const live = s.now !== null;
  const flagged = s.blocks.filter((b) => b.review_flagged).length;

  // detectors: top 4 + other
  const byRule = new Map<RuleId, number>();
  s.alerts.forEach((a) => byRule.set(a.rule_id, (byRule.get(a.rule_id) ?? 0) + 1));
  const ruleRows = [...byRule.entries()].sort((a, b) => b[1] - a[1]);
  const detectorData = [
    ...ruleRows.slice(0, 4).map(([r, n], i) => ({ label: ruleInfo[r].name, value: n, color: detectorColors[i] })),
    ...(ruleRows.length > 4 ? [{ label: "Other detectors", value: ruleRows.slice(4).reduce((t, [, n]) => t + n, 0), color: detectorColors[4] }] : []),
  ];

  // AI verdicts
  const verdicts = (Object.keys(assessmentInfo) as Assessment[]).map((k) => ({
    label: assessmentInfo[k].label,
    value: s.alerts.filter((a) => a.investigation?.assessment === k).length,
    color: assessmentInfo[k].color,
  }));
  const investigated = verdicts.reduce((t, v) => t + v.value, 0);

  const attention = [
    s.kpis.pending > 0 && { n: s.kpis.pending, label: s.kpis.pending === 1 ? "block awaits your approval" : "blocks await your approval", tone: "bg-high", href: "/dashboard/response" },
    flagged > 0 && { n: flagged, label: "block the AI thinks may be benign", tone: "bg-brand", href: "/dashboard/response" },
    { n: s.kpis.kernel_drops, label: "packets lost by the sensor", tone: s.kpis.kernel_drops === 0 ? "bg-ok" : "bg-critical", href: "/dashboard/coverage" },
  ].filter(Boolean) as { n: number; label: string; tone: string; href: string }[];

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <PageTitle title="Overview" description="What was detected, what was done about it, and what the AI concluded.">
        <AgentStatus />
      </PageTitle>

      {/* attention */}
      <section aria-label="Needs your attention" className="clay flex flex-col gap-3 !rounded-[28px] p-4 sm:flex-row sm:items-center sm:gap-2 sm:p-2.5 sm:pl-6">
        <p className="shrink-0 text-sm font-medium text-fg sm:mr-3">Needs your attention</p>
        <div className="grid flex-1 gap-2 sm:flex sm:flex-wrap">
          {attention.map((a) => (
            <Link
              key={a.label}
              href={a.href}
              className="clay-raised group flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm text-muted hover:text-fg"
            >
              <span className={`size-1.5 rounded-full ${a.tone}`} />
              <span className="font-medium text-fg tabular-nums">{a.n}</span> {a.label}
              <ArrowRight className="ml-auto size-3.5 text-subtle transition-transform group-hover:translate-x-0.5 sm:ml-1" />
            </Link>
          ))}
        </div>
      </section>

      {/* KPI strip */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
        <BigStat label="New alerts" hint="Since the run started" icon={BellRing} value={formatNumber(s.kpis.alerts)} href="/dashboard/detections" />
        <BigStat label="Incidents" hint="Current report window" icon={FolderKanban} value={s.kpis.incidents} href="/dashboard/detections" />
        <BigStat label="IPs blocked" hint="Enforced at the router" icon={Ban} value={s.kpis.blocked} href="/dashboard/response" />
        <BigStat label="Awaiting approval" hint="Held by safety rules" icon={Clock3} value={s.kpis.pending} tone={s.kpis.pending > 0 ? "warn" : undefined} href="/dashboard/response" />
        <BigStat label="Router drops" hint="Packets stopped by blocks" icon={ShieldCheck} value={<CompactNum n={s.kpis.router_drops} />} />
        <BigStat label="Sensor loss" hint="Kernel drops · 0 is healthy" icon={Radar} value={s.kpis.kernel_drops} tone={s.kpis.kernel_drops === 0 ? "ok" : "bad"} href="/dashboard/coverage" />
      </div>

      {/* activity + recent */}
      <div className="grid gap-4 xl:grid-cols-3">
        <Widget
          title="Alert activity"
          icon={Activity}
          hint="Alerts per hour, last 24 hours, by sensor severity"
          className="xl:col-span-2"
          action={<Legend className="hidden grid-flow-col sm:grid" items={(["high", "medium", "low"] as const).map((k) => ({ label: severityInfo[k].label, color: severityInfo[k].color }))} />}
          bodyClassName="pt-3"
        >
          <AlertActivityChart />
        </Widget>

        <Widget title="Most recent detections" icon={BellRing} tone="#e05252" action={<WidgetLink href="/dashboard/detections" />} bodyClassName="px-3 pt-3 pb-3">
          <ul className="space-y-1">
            {s.alerts.slice(0, 5).map((a) => (
              <li key={a.incident_id}>
                <Link
                  href={`/dashboard/detections?alert=${encodeURIComponent(a.incident_id)}`}
                  className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/[0.04]"
                >
                  <SeverityTag severity={a.severity} compact />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-baseline gap-2">
                      <span className="truncate text-sm text-fg">{ruleInfo[a.rule_id].name}</span>
                      <span className="ml-auto shrink-0 text-xs text-subtle tabular-nums" title={a.alerted_at}>
                        {live ? ago(a.alerted_at, s.now) : clock(a.alerted_at, live, false)}
                      </span>
                    </p>
                    <p className="mt-1 flex items-center gap-2">
                      <span className="truncate font-mono text-xs text-subtle">
                        {a.src_ip} → {a.dst}
                      </span>
                      <span className="ml-auto hidden shrink-0 sm:inline-flex">
                        <VerdictTag assessment={a.investigation?.assessment} />
                      </span>
                    </p>
                  </div>
                  <ChevronRight className="size-4 shrink-0 text-subtle group-hover:text-fg" />
                </Link>
              </li>
            ))}
          </ul>
        </Widget>
      </div>

      {/* three donuts / bars */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Widget title="Alerts by detector" icon={Radar} tone="#c5c8cd" hint="Which Side A rule fired">
          <div className="flex flex-1 flex-col items-center gap-5 sm:flex-row xl:flex-col 2xl:flex-row">
            <div className="w-44 shrink-0">
              <Donut data={detectorData} center={s.alerts.length} caption="recent alerts" />
            </div>
            <Legend className="w-full" items={detectorData} />
          </div>
        </Widget>

        <Widget title="AI verdicts" icon={Sparkles} hint="Side B's read of each investigated alert">
          <div className="flex flex-1 flex-col items-center gap-5 sm:flex-row xl:flex-col 2xl:flex-row">
            <div className="w-44 shrink-0">
              <Donut data={verdicts} center={investigated} caption="investigated" />
            </div>
            <Legend className="w-full" items={verdicts} />
          </div>
          <p className="clay-well mt-5 rounded-2xl px-4 py-3 text-xs leading-relaxed text-muted">The AI only reads evidence. It can flag a block for review but never blocks.</p>
        </Widget>

        <TimeToBlock className="md:col-span-2 xl:col-span-1" />
      </div>

      <CampaignSummary />
    </div>
  );
}

function CompactNum({ n }: { n: number }) {
  if (n < 10_000) return <>{formatNumber(n)}</>;
  return (
    <>
      {(n / 1000).toFixed(1)}
      <span className="text-[0.55em] text-muted">k</span>
    </>
  );
}

/* ---------------- Detection → block ---------------- */

function TimeToBlock({ className }: { className?: string }) {
  const max = 16;
  const sorted = [...responseTimes].map((r) => r.enforced).sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  return (
    <Widget title="Detection to block" icon={Timer} tone="#4ba57e" hint="Seconds from the first packet to the router block" className={className}>
      <p className="text-5xl leading-none font-extralight tracking-[-0.04em] tabular-nums">
        {median.toFixed(1)}
        <span className="ml-1 text-lg text-muted">s median</span>
      </p>
      <ul className="mt-6 space-y-3.5">
        {responseTimes.map((r) => (
          <li key={r.ip}>
            <div className="mb-1.5 flex items-baseline justify-between gap-2 text-xs">
              <span className="truncate font-mono text-muted">{r.ip}</span>
              <span className="shrink-0 text-subtle">
                {ruleInfo[r.rule].short} · <span className="text-fg tabular-nums">{r.enforced.toFixed(1)} s</span>
              </span>
            </div>
            <div className="clay-well flex h-2.5 overflow-hidden rounded-full">
              <span className="meter-in h-full rounded-l-full bg-slate" style={{ width: `${(r.requested / max) * 100}%` }} />
              <span className="meter-in h-full rounded-r-full bg-brand" style={{ width: `${((r.enforced - r.requested) / max) * 100}%`, animationDelay: "0.3s" }} />
            </div>
          </li>
        ))}
      </ul>
      <Legend
        className="mt-auto grid-cols-2 pt-5"
        items={[
          { label: "To block request", color: "var(--color-slate)" },
          { label: "To router block", color: "var(--color-brand)" },
        ]}
      />
    </Widget>
  );
}

/* ---------------- Campaign before / after ---------------- */

function CampaignSummary() {
  const before = campaignTotals("before");
  const after = campaignTotals("after");
  const rows: { label: string; date: string; t: Record<Outcome, number> }[] = [
    { label: "4 local rules", date: "9 Dec", t: before },
    { label: "ET Open, 53,215 rules", date: "10 Dec", t: after },
  ];
  return (
    <Widget
      title="Attack campaign results"
      icon={Swords}
      tone="#df8740"
      hint={`${campaign.length} scripted network attacks against the lab, before and after loading ET Open`}
      action={<WidgetLink href="/dashboard/coverage">Every attack</WidgetLink>}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="space-y-5">
          {rows.map((r) => (
            <div key={r.date}>
              <p className="mb-2 flex items-baseline gap-2 text-sm">
                <span className="text-fg">{r.date}</span>
                <span className="text-xs text-subtle">{r.label}</span>
              </p>
              <div className="clay-well flex h-9 gap-1 overflow-hidden rounded-full p-1">
                {(Object.keys(outcomeInfo) as Outcome[]).map((k) =>
                  r.t[k] > 0 ? (
                    <span
                      key={k}
                      className="meter-in flex items-center rounded-full px-3 text-xs font-semibold text-black/75 tabular-nums"
                      style={{ width: `${(r.t[k] / campaign.length) * 100}%`, background: outcomeInfo[k].color }}
                      title={`${outcomeInfo[k].label}: ${r.t[k]}`}
                    >
                      {r.t[k]}
                    </span>
                  ) : null,
                )}
              </div>
            </div>
          ))}
          <Legend className="grid-cols-1 sm:grid-flow-col sm:grid-cols-none sm:justify-start" items={(Object.keys(outcomeInfo) as Outcome[]).map((k) => ({ label: outcomeInfo[k].label, color: outcomeInfo[k].color }))} />
        </div>
        <dl className="grid grid-cols-3 gap-2 lg:w-[440px]">
          {(Object.keys(outcomeInfo) as Outcome[]).map((k) => {
            const d = after[k] - before[k];
            return (
              <div key={k} className="clay-raised rounded-2xl px-4 py-4">
                <dt className="text-xs text-subtle">{outcomeInfo[k].label}</dt>
                <dd className="mt-2 text-4xl font-extralight tabular-nums">{after[k]}</dd>
                <dd className={cn("mt-1 text-xs tabular-nums", d === 0 ? "text-subtle" : (k === "missed") === d < 0 ? "text-ok" : "text-high")}>
                  {d > 0 ? "+" : ""}
                  {d} vs 9 Dec
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </Widget>
  );
}
