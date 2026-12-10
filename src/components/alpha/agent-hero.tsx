"use client";

import Link from "next/link";
import { ArrowRight, Ban, Check, ShieldAlert, ShieldCheck, ShieldX } from "lucide-react";
import { useHeartbeat } from "@/components/alpha/live";
import { modeInfo, responseTimes } from "@/data/alpha";
import { ago, useAlpha } from "@/hooks/use-alpha";
import { cn } from "@/lib/utils";

const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

/**
 * The first thing on the Overview: is the agent working, and how fast does it act?
 */
export function AgentHero({ attention }: { attention: { n: number; label: string; tone: string; href: string }[] }) {
  const s = useAlpha();
  const hb = useHeartbeat();
  const requested = median(responseTimes.map((r) => r.requested));
  const enforced = median(responseTimes.map((r) => r.enforced));
  const fastest = Math.min(...responseTimes.map((r) => r.enforced));
  const ok = !hb.stalled;

  const steps = [
    { label: "Detected", sub: "Sensor match", t: 0, icon: ShieldAlert },
    { label: "Block requested", sub: "Response engine", t: requested, icon: Ban },
    { label: "Enforced", sub: "At the router", t: enforced, icon: Check },
  ];

  return (
    <section aria-label="Agent status" className="clay overflow-hidden !rounded-[28px]">
      <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-10">
        {/* status */}
        <div className="flex items-center gap-5 sm:gap-6">
          <Orb ok={ok} />
          <div className="min-w-0">
            <p className={cn("text-[11px] font-medium tracking-[0.16em] uppercase", ok ? "text-ok" : "text-critical")}>
              {ok ? "Agent status · live" : "Agent status · stalled"}
            </p>
            <h2 className="mt-1.5 text-[1.75rem] leading-tight font-medium tracking-tight sm:text-[2rem]">
              {ok ? "Protecting the network" : "No cycle for " + Math.round(hb.age) + "s"}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {ok ? (
                <>
                  Watching every {s.watch.cycle_seconds}s{hb.live && <> · last cycle {ago(hb.last, hb.now)}</>} · sensor lost{" "}
                  <span className={s.kpis.kernel_drops === 0 ? "text-ok" : "text-critical"}>{s.kpis.kernel_drops}</span> packets
                </>
              ) : (
                "Detection and blocking are paused until the agent recovers."
              )}
            </p>
            <Link
              href="/dashboard/response"
              className="clay-raised mt-4 inline-flex h-9 items-center gap-2 rounded-full px-4 text-xs text-muted hover:text-fg"
              title={modeInfo[s.mode].blurb}
            >
              <span className={cn("size-1.5 rounded-full", s.mode === "auto" ? "bg-brand" : s.mode === "approve" ? "bg-high" : "bg-slate")} />
              <span className="text-fg">{modeInfo[s.mode].label} mode</span>
              <span className="text-subtle">· Change</span>
            </Link>
          </div>
        </div>

        {/* speed */}
        <div className="clay-well rounded-[22px] p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <p className="text-xs text-subtle">From first packet to router block</p>
              <p className="mt-1 text-5xl leading-none font-extralight tracking-[-0.04em] tabular-nums sm:text-6xl">
                {enforced.toFixed(1)}
                <span className="ml-1 text-xl text-muted">s</span>
              </p>
            </div>
            <p className="text-xs text-subtle">
              median of the last {responseTimes.length} blocks · fastest <span className="text-fg tabular-nums">{fastest.toFixed(1)} s</span>
            </p>
          </div>

          {/* pipeline */}
          <div className="relative mt-7">
            <div className="absolute top-[19px] right-[16.66%] left-[16.66%] h-1 overflow-hidden rounded-full bg-white/[0.06]">
              {ok && (
                <div className="pipe-run absolute inset-0">
                  <span className="absolute top-0 left-0 h-1 w-10 -translate-x-full rounded-full bg-brand" />
                </div>
              )}
            </div>
            <ol className="relative grid grid-cols-3">
              {steps.map((st, i) => (
                <li key={st.label} className="flex flex-col items-center text-center">
                  <span
                    className="clay-pebble grid size-10 place-items-center rounded-full"
                    style={{ ["--tone" as string]: !ok ? "#7d828a" : i === 2 ? "#4ba57e" : i === 1 ? "#5b7cfa" : "#df8740" }}
                  >
                    <st.icon className="size-[18px]" strokeWidth={1.8} />
                  </span>
                  <span className="mt-2.5 text-sm text-fg">{st.label}</span>
                  <span className="text-xs text-subtle">{st.sub}</span>
                  <span className="mt-1 font-mono text-xs text-muted tabular-nums">{i === 0 ? "0.0 s" : `+${st.t.toFixed(1)} s`}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* needs you */}
      <div className="flex flex-col gap-3 bg-black/20 px-5 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:px-7">
        <p className="shrink-0 text-sm font-medium text-fg sm:mr-2">Needs your attention</p>
        <div className="grid flex-1 gap-2 sm:flex sm:flex-wrap">
          {attention.map((a) => (
            <Link key={a.label} href={a.href} className="clay-raised group flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm text-muted hover:text-fg">
              <span className={`size-1.5 rounded-full ${a.tone}`} />
              <span className="font-medium text-fg tabular-nums">{a.n}</span> {a.label}
              <ArrowRight className="ml-auto size-3.5 text-subtle transition-transform group-hover:translate-x-0.5 sm:ml-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Orb({ ok }: { ok: boolean }) {
  const tone = ok ? "#4ba57e" : "#e05252";
  const Icon = ok ? ShieldCheck : ShieldX;
  return (
    <div className="relative grid size-20 shrink-0 place-items-center sm:size-24" aria-hidden>
      <span className="orb-ring absolute inset-0 rounded-full" style={{ background: `${tone}33` }} />
      <span className="orb-ring absolute inset-0 rounded-full [animation-delay:1.4s]" style={{ background: `${tone}26` }} />
      <span className="clay-pebble relative grid size-16 place-items-center rounded-full sm:size-[76px]" style={{ ["--tone" as string]: tone }}>
        <Icon className="size-7 sm:size-8" strokeWidth={1.6} />
      </span>
    </div>
  );
}
