import { CheckCircle2, FlaskConical, TriangleAlert } from "lucide-react";
import { BigStat, Donut, Legend, PageTitle, Widget } from "@/components/alpha/ui";
import { campaign, campaignTotals, initialState, outcomeInfo, sensor, type Outcome } from "@/data/alpha";
import { cn, formatNumber } from "@/lib/utils";

export function CoverageView() {
  const totalRules = sensor.etRules + sensor.localRules;
  const maxClass = Math.max(...sensor.topClasstypes.map((c) => c.value));
  const after = campaignTotals("after");

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <PageTitle title="Sensor & coverage" description="What Side A runs, how it was tested, and what it honestly cannot see." />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        <BigStat label="Rules loaded" hint={`${formatNumber(sensor.etRules)} ET Open + ${sensor.localRules} local`} value={<>{(totalRules / 1000).toFixed(1)}<span className="text-[0.55em] text-muted">k</span></>} />
        <BigStat label="Load failures" hint="Rules that failed to compile" value={sensor.loadFailures} tone="ok" />
        <BigStat label="Packets captured" hint={`Uptime ${sensor.health.uptime}`} value={<>{(sensor.health.captured_packets / 1e6).toFixed(1)}<span className="text-[0.55em] text-muted">M</span></>} />
        <BigStat label="Kernel drops" hint="Packets the sensor missed" value={sensor.health.kernel_drops} tone="ok" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Widget title="Ruleset" hint={`${sensor.engine} · ${sensor.ruleset} fetched ${sensor.fetched}`}>
          <p className="text-xs text-subtle">What a match is allowed to do</p>
          <div className="mt-3 flex h-7 gap-0.5 overflow-hidden rounded-md">
            <span className="meter-in h-full bg-brand" style={{ width: `${(sensor.mayBlock / sensor.etRules) * 100}%` }} title={`May block: ${formatNumber(sensor.mayBlock)}`} />
            <span className="meter-in h-full bg-graphite" style={{ width: `${(sensor.recordOnly / sensor.etRules) * 100}%` }} title={`Record only: ${formatNumber(sensor.recordOnly)}`} />
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-3">
            {[
              ["May block", sensor.mayBlock, "bg-brand"],
              ["Record only", sensor.recordOnly, "bg-graphite"],
              ["Reset conn.", sensor.reset, "bg-silver"],
            ].map(([l, v, c]) => (
              <div key={l as string}>
                <dt className="flex items-center gap-1.5 text-xs text-subtle">
                  <span className={cn("size-2 rounded-full", c as string)} />
                  {l}
                </dt>
                <dd className="mt-1 text-xl font-light tabular-nums">{formatNumber(v as number)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-auto border-t border-white/[0.07] pt-3 font-mono text-[11px] break-all text-subtle" title="SHA-256 of the pinned ruleset">
            sha256 {sensor.sha256.slice(0, 16)}…{sensor.sha256.slice(-8)}
          </p>
        </Widget>

        <Widget title="Rules by ET severity" hint="How the ruleset author rates each signature">
          <div className="flex flex-1 flex-col items-center gap-5 sm:flex-row lg:flex-col 2xl:flex-row">
            <div className="w-44 shrink-0">
              <Donut data={sensor.etSeverity} center={<>{(sensor.etRules / 1000).toFixed(1)}k</>} caption="ET rules" />
            </div>
            <Legend className="w-full" items={sensor.etSeverity.map((s) => ({ ...s, value: formatNumber(s.value) }))} />
          </div>
        </Widget>

        <Widget title="Top rule classes" hint="Largest signature families loaded">
          <ul className="space-y-3.5">
            {sensor.topClasstypes.map((c) => (
              <li key={c.label}>
                <div className="mb-1.5 flex justify-between gap-2 text-xs">
                  <span className="truncate font-mono text-muted">{c.label}</span>
                  <span className="text-fg tabular-nums">{formatNumber(c.value)}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                  <div className="meter-in h-full rounded-full bg-silver/80" style={{ width: `${(c.value / maxClass) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Widget>
      </div>

      <Widget
        title="Attack campaign, attack by attack"
        hint={`${campaign.length} network attacks · 9 Dec with 4 local rules vs 10 Dec with ET Open · ${after.stopped} now stopped, ${after.missed} still missed`}
        action={<Legend className="hidden grid-flow-col md:grid" items={(Object.keys(outcomeInfo) as Outcome[]).map((k) => ({ label: outcomeInfo[k].label, color: outcomeInfo[k].color }))} />}
        bodyClassName="p-0 pt-3"
      >
        <table className="w-full table-fixed text-sm">
          <thead className="border-y border-white/[0.08] text-left text-xs text-muted">
            <tr>
              <th className="w-12 py-3 pl-5 font-normal">ID</th>
              <th className="px-3 py-3 font-normal">Attack</th>
              <th className="hidden w-[120px] py-3 font-normal md:table-cell">Track</th>
              <th className="w-[72px] py-3 text-center font-normal sm:w-[170px]">9 Dec</th>
              <th className="w-[72px] py-3 text-center font-normal sm:w-[170px]">10 Dec</th>
              <th className="hidden w-[110px] py-3 pr-5 text-right font-normal lg:table-cell">Blocked in</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {campaign.map((c) => (
              <tr key={c.id}>
                <td className="py-2.5 pl-5 font-mono text-xs text-subtle">{c.id}</td>
                <td className="px-3 py-2.5">
                  <p className="truncate text-fg">{c.intent}</p>
                  {c.collateral && <p className="text-xs text-high">+ collateral: normal users saw failed requests</p>}
                </td>
                <td className="hidden py-2.5 text-xs text-muted md:table-cell">{c.track}</td>
                <td className="px-1 py-2.5 sm:px-3"><OutcomeCell o={c.before} /></td>
                <td className="px-1 py-2.5 sm:px-3"><OutcomeCell o={c.after} improved={c.after !== c.before} /></td>
                <td className="hidden py-2.5 pr-5 text-right font-mono text-xs text-muted tabular-nums lg:table-cell">{c.blocked_s ? `${c.blocked_s.toFixed(1)} s` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Widget>

      <div className="grid gap-4 lg:grid-cols-2">
        <Widget title="What the evidence cannot show" hint="Stated plainly, so nobody over-trusts the dashboard">
          <ul className="space-y-3">
            {initialState.coverage.map((c) => (
              <li key={c} className="flex gap-3 text-sm leading-relaxed text-fg">
                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-medium" />
                {c}
              </li>
            ))}
          </ul>
        </Widget>
        <Widget title="Capabilities" hint="Verified in the lab, or still lab-only">
          <ul className="divide-y divide-white/[0.06]">
            {initialState.capabilities.map((c) => (
              <li key={c.name} className="flex items-center gap-3 py-2.5">
                {c.status === "verified" ? <CheckCircle2 className="size-4 shrink-0 text-ok" /> : <FlaskConical className="size-4 shrink-0 text-subtle" />}
                <span className="flex-1 text-sm text-fg">{c.name}</span>
                <span className={cn("rounded-full px-2 py-0.5 text-xs", c.status === "verified" ? "bg-ok/15 text-ok" : "bg-white/[0.06] text-muted")}>
                  {c.status === "verified" ? "Verified" : "Lab"}
                </span>
              </li>
            ))}
          </ul>
        </Widget>
      </div>
    </div>
  );
}

function OutcomeCell({ o, improved }: { o: Outcome; improved?: boolean }) {
  const info = outcomeInfo[o];
  return (
    <span
      className="flex h-7 items-center justify-center gap-1.5 rounded-md text-xs font-medium"
      style={{ background: `${info.color}26`, color: info.color, boxShadow: improved ? `inset 0 0 0 1px ${info.color}` : undefined }}
      title={info.label}
    >
      <span className="size-1.5 rounded-full" style={{ background: info.color }} />
      <span className="hidden sm:inline">{o === "stopped" ? "Stopped" : o === "detected" ? "Detected" : "Missed"}</span>
    </span>
  );
}
