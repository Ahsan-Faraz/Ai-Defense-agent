import { PauseWhenHidden } from "@/components/shared/pause-when-hidden";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

const feed = [
  ["16:24:22", "critical", "Prompt injection", "support-copilot", "Blocked"],
  ["16:24:19", "high", "Jailbreak · DAN variant", "chat-gateway", "Blocked"],
  ["16:24:15", "high", "PII in response", "rag-retriever", "Redacted"],
  ["16:24:11", "medium", "Tool call outside policy", "procure-bot", "Denied"],
  ["16:24:07", "critical", "Malicious pickle", "model-registry", "Quarantined"],
  ["16:24:02", "medium", "Extraction pattern", "fraud-scorer-v3", "Throttled"],
  ["16:23:58", "low", "Cost spike", "chat-gateway", "Monitored"],
  ["16:23:51", "high", "Indirect injection (web)", "research-agent", "Blocked"],
  ["16:23:44", "high", "Secrets in output", "code-review-bot", "Redacted"],
  ["16:23:40", "medium", "Off-policy topic", "marketing-writer", "Monitored"],
] as const;

const sevDot = { critical: "bg-critical", high: "bg-high", medium: "bg-medium", low: "bg-slate" } as const;

const hourly = [42, 38, 30, 26, 22, 28, 40, 66, 92, 110, 124, 131, 118, 140, 162, 155, 149, 170, 188, 160, 132, 104, 80, 61];
const hMax = Math.max(...hourly);

const tactics = ["Recon", "Access", "Exec", "Persist", "Evade", "Discover", "Collect", "Exfil", "Impact", "ML Attack", "Staging", "Poison"];
// deterministic coverage levels 0..3
const cells = tactics.flatMap((_, c) => [0, 1, 2].map((r) => ((c * 7 + r * 3) % 5 === 0 ? 0 : ((c + r * 2) % 3) + 1)));
const pulsing = new Set([4, 13, 22, 29]);

const agents = [
  ["Sentinel", "Inspecting 1,204 req/s"],
  ["Responder", "12,847 actions today"],
  ["Hunter", "Tracking 3 campaigns"],
  ["Red Team", "Running RT-118"],
  ["Policy", "3 tunes this week"],
  ["Scanner", "Idle · next scan 17:00"],
] as const;

function Tile({ className, title, meta, children }: { className?: string; title: string; meta?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={cn("flex flex-col overflow-hidden glass-card rounded-2xl", className)}>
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
          <p className="font-mono text-xs text-brand">/ command center</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">
            See every attack.
            <br />
            <span className="text-subtle">And what was done about it.</span>
          </h2>
        </div>
        <p className="max-w-md text-muted lg:justify-self-end">
          One place for security and ML teams: live detections, autonomous responses, coverage
          against MITRE ATLAS, and what still needs a human.
        </p>
      </Reveal>

      <PauseWhenHidden className="mt-10 md:mt-12 grid gap-4 lg:grid-cols-6">
        {/* live feed */}
        <Reveal className="lg:col-span-4 lg:row-span-2">
          <Tile
            className="h-full"
            title="Live threat feed"
            meta={
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <span className="size-1.5 animate-pulse rounded-full bg-ok" /> streaming
              </span>
            }
          >
            <div className="mt-4 grid grid-cols-[80px_1fr_1fr_90px] gap-3 border-y border-border px-5 py-2 text-xs tracking-wider text-subtle uppercase max-sm:grid-cols-[1fr_90px]">
              <span className="max-sm:hidden">Time</span>
              <span>Threat</span>
              <span className="max-sm:hidden">Target</span>
              <span>Action</span>
            </div>
            <div className="relative h-[330px] overflow-hidden">
              <ul className="feed-scroll">
                {[...feed, ...feed].map(([t, sev, what, target, act], i) => (
                  <li key={i} className="grid h-11 grid-cols-[80px_1fr_1fr_90px] items-center gap-3 border-b border-border px-5 text-xs max-sm:grid-cols-[1fr_90px]">
                    <span className="font-mono text-subtle max-sm:hidden">{t}</span>
                    <span className="flex items-center gap-2 truncate text-fg">
                      <span className={cn("size-1.5 shrink-0 rounded-full", sevDot[sev])} />
                      {what}
                    </span>
                    <span className="truncate font-mono text-muted max-sm:hidden">{target}</span>
                    <span className="text-muted">{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Tile>
        </Reveal>

        {/* blocked 24h */}
        <Reveal className="lg:col-span-2" delay={80}>
          <Tile className="h-full" title="Blocked · last 24h">
            <p className="px-5 pt-3 text-4xl font-semibold tracking-tight tabular-nums">12,847</p>
            <div className="flex h-24 items-end gap-[3px] px-5 pt-4 pb-5">
              {hourly.map((v, i) => (
                <div
                  key={i}
                  className={cn("grow-bar flex-1 rounded-[2px]", i === 18 ? "bg-brand" : "bg-border-strong")}
                  style={{ height: `${(v / hMax) * 100}%`, transitionDelay: `${i * 25}ms` }}
                />
              ))}
            </div>
          </Tile>
        </Reveal>

        {/* MTTR comparison */}
        <Reveal className="lg:col-span-2" delay={160}>
          <Tile className="h-full" title="Time to respond">
            <div className="space-y-4 px-5 pt-4 pb-5">
              <div>
                <div className="flex justify-between text-xs">
                  <span className="text-fg">Aegis</span>
                  <span className="font-mono text-fg">184 ms</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-border">
                  <div className="h-full w-[2%] min-w-1.5 rounded-full bg-brand" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Typical SOC triage</span>
                  <span className="font-mono text-muted">4 h 12 m</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-border">
                  <div className="grow-x h-full w-full rounded-full bg-slate" />
                </div>
              </div>
              <p className="text-xs text-subtle">≈ 82,000× faster, measured across 30 days.</p>
            </div>
          </Tile>
        </Reveal>

        {/* ATLAS heatmap */}
        <Reveal className="lg:col-span-3" delay={80}>
          <Tile className="h-full" title="MITRE ATLAS coverage" meta={<span className="font-mono text-xs text-muted">91%</span>}>
            <div className="px-5 pt-4 pb-5">
              <div className="grid grid-cols-12 gap-1">
                {cells.map((lvl, i) => (
                  <div
                    key={i}
                    className={cn(
                      "h-6 rounded-[3px]",
                      lvl === 0 && "bg-border",
                      lvl === 1 && "bg-brand/25",
                      lvl === 2 && "bg-brand/50",
                      lvl === 3 && "bg-brand/85",
                      pulsing.has(i) && "cell-pulse",
                    )}
                    style={pulsing.has(i) ? { animationDelay: `${(i % 4) * 0.7}s` } : undefined}
                  />
                ))}
              </div>
              <div className="mt-3 flex justify-between text-xs text-subtle">
                <span>{tactics[0]}</span>
                <span>{tactics[5]}</span>
                <span>{tactics[11]}</span>
              </div>
            </div>
          </Tile>
        </Reveal>

        {/* agents */}
        <Reveal className="lg:col-span-3" delay={160}>
          <Tile className="h-full" title="Defense agents" meta={<span className="text-xs text-muted">6 / 6 online</span>}>
            <ul className="mt-3 divide-y divide-border">
              {agents.map(([name, status], i) => (
                <li key={name} className="flex items-center justify-between px-5 py-2.5 text-xs">
                  <span className="w-20 text-fg">{name}</span>
                  <span className="flex-1 truncate text-muted">{status}</span>
                  <span className="flex h-3 items-end gap-0.5" aria-hidden>
                    {[0, 1, 2, 3].map((b) => (
                      <span
                        key={b}
                        className={cn("eq-bar w-[3px] rounded-full", name === "Scanner" ? "bg-border-strong" : "bg-brand")}
                        style={{ animationDelay: `${(i * 4 + b) * -0.17}s`, animationPlayState: name === "Scanner" ? "paused" : undefined }}
                      />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </Tile>
        </Reveal>
      </PauseWhenHidden>
    </section>
  );
}
