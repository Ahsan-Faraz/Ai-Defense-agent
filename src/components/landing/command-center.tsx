import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PauseWhenHidden } from "@/components/shared/pause-when-hidden";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

const feed = [
  ["19:28:40", "high", "Undeclared connection", "edge-proxy → records-db", "Held for you"],
  ["19:28:32", "high", "Nmap SYN sweep", "203.0.113.47", "Blocked"],
  ["19:27:58", "medium", "Repeated sign-in failures", "198.51.100.61", "Blocked"],
  ["19:27:41", "low", "Config change, not reviewed", "auth-svc", "Raised"],
  ["19:27:12", "high", "Large read of restricted data", "records-api", "Blocked"],
  ["19:26:50", "medium", "Agent tool-policy mismatch", "agent-runner", "Flagged"],
  ["19:26:31", "high", "Path traversal attempt", "192.0.2.144", "Blocked"],
  ["19:26:02", "low", "Unknown listener :4444", "agent-runner", "Raised"],
  ["19:25:47", "medium", "Cross-boundary authorization", "auth-svc", "Held for you"],
  ["19:25:20", "high", "Signature: ET EXPLOIT", "203.0.113.88", "Blocked"],
] as const;

const sevDot = { high: "bg-[#e05252]", medium: "bg-[#df8740]", low: "bg-[#cfa83f]" } as const;

const hourly = [3, 2, 1, 2, 4, 3, 6, 9, 12, 14, 11, 16, 13, 18, 21, 17, 15, 19, 24, 20, 14, 10, 7, 5];
const hMax = Math.max(...hourly);

const verdicts = [
  ["Suspicious", 41, "#5b7cfa"],
  ["Needs review", 23, "#b4c3fb"],
  ["Likely benign", 29, "#4ba57e"],
  ["Not enough evidence", 7, "#6b7079"],
] as const;

const modes = [
  ["Auto", "Blocks on its own, within the safety rules", true],
  ["Approve", "Every block waits for a human", false],
  ["Dry run", "Only records what it would block", false],
] as const;

function Tile({ className, title, meta, children }: { className?: string; title: string; meta?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={cn("clay flex flex-col overflow-hidden !rounded-[24px]", className)}>
      <div className="flex items-center justify-between px-5 pt-5">
        <p className="text-sm font-medium text-fg">{title}</p>
        {meta}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
}

export function CommandCenter() {
  return (
    <section id="command" className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <Reveal className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="font-mono text-xs text-brand">/ the dashboard</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">
            See every attack.
            <br />
            <span className="text-subtle">And what was done about it.</span>
          </h2>
        </div>
        <div className="max-w-md text-muted lg:justify-self-end">
          Every alert with the AI&apos;s read of it, every block and who approved it, and what still
          needs a human. All in one calm screen.
          <Link href="/dashboard" className="mt-4 flex w-fit items-center gap-1.5 text-sm text-brand-light hover:text-fg">
            Open the live dashboard <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </Reveal>

      <PauseWhenHidden className="mt-10 grid gap-4 md:mt-12 lg:grid-cols-6 [&>*]:min-w-0">
        {/* live feed */}
        <Reveal className="lg:col-span-4 lg:row-span-2">
          <Tile
            className="h-full"
            title="Live detections"
            meta={
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <span className="size-1.5 animate-pulse rounded-full bg-ok" /> agent live
              </span>
            }
          >
            <div className="mt-4 grid grid-cols-[80px_minmax(0,1fr)_minmax(0,1fr)_96px] gap-3 border-y border-white/[0.05] px-5 py-2 text-xs tracking-wider text-subtle uppercase max-sm:grid-cols-[minmax(0,1fr)_96px]">
              <span className="max-sm:hidden">Time</span>
              <span>Detection</span>
              <span className="max-sm:hidden">Source</span>
              <span>Action</span>
            </div>
            <div className="relative h-[330px] overflow-hidden">
              <ul className="feed-scroll">
                {[...feed, ...feed].map(([t, sev, what, target, act], i) => (
                  <li key={i} className="grid h-11 grid-cols-[80px_minmax(0,1fr)_minmax(0,1fr)_96px] items-center gap-3 border-b border-white/[0.05] px-5 text-xs max-sm:grid-cols-[minmax(0,1fr)_96px]">
                    <span className="font-mono text-subtle max-sm:hidden">{t}</span>
                    <span className="flex items-center gap-2 truncate text-fg">
                      <span className={cn("size-1.5 shrink-0 rounded-full", sevDot[sev])} />
                      {what}
                    </span>
                    <span className="truncate font-mono text-muted max-sm:hidden">{target}</span>
                    <span className={cn(act === "Blocked" ? "text-ok" : act === "Held for you" ? "text-[#df8740]" : "text-muted")}>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Tile>
        </Reveal>

        {/* blocked 24h */}
        <Reveal className="lg:col-span-2" delay={80}>
          <Tile className="h-full" title="Alerts · last 24 hours">
            <p className="px-5 pt-3 text-4xl font-semibold tracking-tight tabular-nums">213</p>
            <div className="flex h-24 items-end gap-[3px] px-5 pt-4 pb-5">
              {hourly.map((v, i) => (
                <div
                  key={i}
                  className={cn("grow-bar flex-1 rounded-[2px]", i === 18 ? "bg-brand" : "bg-white/[0.09]")}
                  style={{ height: `${(v / hMax) * 100}%`, transitionDelay: `${i * 25}ms` }}
                />
              ))}
            </div>
          </Tile>
        </Reveal>

        {/* MTTR comparison */}
        <Reveal className="lg:col-span-2" delay={160}>
          <Tile className="h-full" title="Detection to block">
            <div className="space-y-4 px-5 pt-4 pb-5">
              <div>
                <div className="flex justify-between text-xs">
                  <span className="text-fg">Aegis</span>
                  <span className="font-mono text-fg">6.9 s</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full clay-well">
                  <div className="h-full w-[2%] min-w-2 rounded-full bg-brand" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Typical SOC triage</span>
                  <span className="font-mono text-muted">4 h 12 m</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full clay-well">
                  <div className="grow-x h-full w-full rounded-full bg-slate" />
                </div>
              </div>
              <p className="text-xs text-subtle">Median of the last five blocks in the lab. Fastest: 4.1 s.</p>
            </div>
          </Tile>
        </Reveal>

        {/* AI verdicts */}
        <Reveal className="lg:col-span-3" delay={80}>
          <Tile className="h-full" title="What the AI concluded" meta={<span className="font-mono text-xs text-muted">100 alerts</span>}>
            <div className="px-5 pt-4 pb-5">
              <div className="clay-well flex h-3 overflow-hidden rounded-full">
                {verdicts.map(([l, v, c]) => (
                  <span key={l} className="h-full" style={{ width: `${v}%`, background: c }} />
                ))}
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
                {verdicts.map(([l, v, c]) => (
                  <li key={l} className="flex items-center justify-between gap-2 text-xs">
                    <span className="flex min-w-0 items-center gap-2 text-muted">
                      <span className="size-2 shrink-0 rounded-full" style={{ background: c }} />
                      <span className="truncate">{l}</span>
                    </span>
                    <span className="font-mono text-fg">{v}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </Tile>
        </Reveal>

        {/* response mode */}
        <Reveal className="lg:col-span-3" delay={160}>
          <Tile className="h-full" title="You choose how far it goes" meta={<span className="text-xs text-muted">Response mode</span>}>
            <ul className="space-y-1.5 p-3 pt-3">
              {modes.map(([name, blurb, on]) => (
                <li key={name} className={cn("flex items-center gap-3 rounded-2xl px-3 py-2.5 text-xs", on ? "clay-raised" : "")}>
                  <span className={cn("size-2 shrink-0 rounded-full", on ? "bg-brand" : "bg-white/15")} />
                  <span className="w-16 shrink-0 font-medium text-fg">{name}</span>
                  <span className="min-w-0 flex-1 truncate text-muted">{blurb}</span>
                </li>
              ))}
            </ul>
          </Tile>
        </Reveal>
      </PauseWhenHidden>
    </section>
  );
}
