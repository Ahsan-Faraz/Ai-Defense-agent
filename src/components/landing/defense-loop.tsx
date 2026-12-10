"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    key: "Detect",
    title: "Watch every packet and every log.",
    body: "A Suricata sensor reads traffic at the network edge with 53,215 signatures, while audit rules watch sign-ins, database reads, hosts and AI agents. Anything odd becomes an alert.",
  },
  {
    key: "Investigate",
    title: "Read the evidence like an analyst would.",
    body: "The AI agent pulls the flows, logs and asset records behind each alert, explains what happened in plain words and gives a verdict. Text inside the evidence is treated as data, never as orders.",
  },
  {
    key: "Respond",
    title: "Block at the router in seconds.",
    body: "In Auto mode the agent blocks on its own within safety rules. In Approve mode it waits for you. Dry run only records what it would do. Every block expires and can be undone.",
  },
  {
    key: "Prove",
    title: "Test it against real attacks.",
    body: "A replayable campaign runs 25 attack scenarios against the lab, so you can see what was stopped, what was only seen and what was missed — before and after each change.",
  },
] as const;

/* ---------- step artefacts ---------- */

function DetectArtefact() {
  const rows = [
    ["19:28:31.904", "10.10.0.5 → edge-proxy:443", "pass", false],
    ["19:28:32.118", "auth-svc · sign-in ok", "pass", false],
    ["19:28:32.402", "203.0.113.47 · SYN sweep ×1,024", "alert", true],
    ["19:28:32.511", "records-api → records-db:5432", "pass", false],
  ] as const;
  return (
    <div className="divide-y divide-white/[0.05] font-mono text-[12px]">
      {rows.map(([t, what, v, bad]) => (
        <div key={t} className={cn("grid grid-cols-[96px_1fr_auto] gap-3 px-4 py-2.5", bad && "bg-critical/[0.07]")}>
          <span className="text-subtle">{t}</span>
          <span className={cn("truncate", bad ? "text-fg" : "text-muted")}>{what}</span>
          <span className={bad ? "text-critical" : "text-subtle"}>{v}</span>
        </div>
      ))}
    </div>
  );
}

function DecideArtefact() {
  const signals = [
    "1,024 ports probed, none completed",
    "Source has no history on this network",
    "Target is the public edge, not a client",
  ];
  return (
    <div className="p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted">AI verdict</span>
        <span className="rounded-full bg-brand/15 px-2.5 py-1 text-xs font-medium text-brand-light">Suspicious</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-fg">A scan from outside, looking for an open service. Not a real client.</p>
      <ul className="mt-4 space-y-2">
        {signals.map((s) => (
          <li key={s} className="flex items-center gap-2 text-xs text-muted">
            <Check className="size-3.5 shrink-0 text-brand" /> {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

function RespondArtefact() {
  const actions = [
    ["Alert raised", "0.0 s"],
    ["AI verdict: suspicious", "3.8 s"],
    ["Block requested", "6.2 s"],
    ["Router enforced · 30 min", "6.9 s"],
  ] as const;
  return (
    <ul className="divide-y divide-white/[0.05]">
      {actions.map(([a, t]) => (
        <li key={a} className="flex items-center justify-between px-4 py-2.5 text-xs">
          <span className="flex items-center gap-2 text-fg">
            <Check className="size-3.5 text-ok" /> {a}
          </span>
          <span className="font-mono text-subtle">+{t}</span>
        </li>
      ))}
    </ul>
  );
}

function LearnArtefact() {
  const rows = [
    ["Stopped", 9, 11, "#4ba57e"],
    ["Seen only", 0, 4, "#cfa83f"],
    ["Missed", 16, 10, "#e05252"],
  ] as const;
  return (
    <div className="p-4">
      <p className="flex justify-between text-xs text-subtle">
        <span>25 scenarios</span>
        <span className="font-mono">9 Dec → 10 Dec</span>
      </p>
      <ul className="mt-3 space-y-3">
        {rows.map(([l, before, after, c]) => (
          <li key={l} className="grid grid-cols-[72px_1fr_56px] items-center gap-3 text-xs">
            <span className="text-muted">{l}</span>
            <span className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
              <span className="block h-full rounded-full" style={{ width: `${(after / 25) * 100}%`, background: c }} />
            </span>
            <span className="text-right font-mono text-fg">
              <span className="text-subtle">{before} →</span> {after}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const artefacts = [DetectArtefact, DecideArtefact, RespondArtefact, LearnArtefact];

/* ---------- loop ring ---------- */

function LoopRing({ active }: { active: number }) {
  const R = 150;
  const C = 2 * Math.PI * R;
  const progress = (active + 1) / steps.length;
  // nodes at top, right, bottom, left
  const pos = [
    [200, 50],
    [350, 200],
    [200, 350],
    [50, 200],
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[400px]">
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="200" cy="200" r={R} fill="none" stroke="#24262b" strokeWidth="6" />
        <circle
          cx="200"
          cy="200"
          r={R}
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - progress)}
          style={{ transition: "stroke-dashoffset 0.9s cubic-bezier(.2,.7,.2,1)" }}
        />
      </svg>
      {steps.map((s, i) => (
        <div
          key={s.key}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${(pos[i][0] / 400) * 100}%`, top: `${(pos[i][1] / 400) * 100}%` }}
        >
          <span
            className={cn(
              "block rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-500",
              i === active
                ? "clay-accent border-transparent"
                : i < active
                  ? "clay-raised border-transparent text-fg"
                  : "clay-raised border-transparent text-subtle",
            )}
          >
            {s.key}
          </span>
        </div>
      ))}
      <div className="absolute inset-0 grid place-content-center text-center">
        <p className="font-mono text-5xl font-light tracking-tight text-fg tabular-nums">0{active + 1}</p>
        <p className="mt-1 text-xs text-subtle">of 04 · continuous loop</p>
      </div>
    </div>
  );
}

export function DefenseLoop() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="how" className="clay-canvas">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        {/* sticky side */}
        <div className="pt-20 md:pt-24 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pt-0">
          <p className="font-mono text-xs text-brand">/ how it works</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">
            A defense loop
            <br />
            <span className="text-subtle">that never sleeps.</span>
          </h2>
          <div className="mt-12 hidden lg:block">
            <LoopRing active={active} />
          </div>
        </div>

        {/* scrolling steps */}
        <div className="pb-20 md:pb-24 lg:py-[22vh]">
          {steps.map((s, i) => {
            const Artefact = artefacts[i];
            return (
              <div
                key={s.key}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-step={i}
                className={cn(
                  "py-12 transition-opacity duration-500 lg:flex lg:min-h-[48vh] lg:flex-col lg:justify-center",
                  i === active ? "lg:opacity-100" : "lg:opacity-30",
                )}
              >
                <p className="font-mono text-xs text-subtle">
                  0{i + 1} — <span className="text-brand">{s.key}</span>
                </p>
                <h3 className="mt-4 text-2xl font-medium tracking-tight sm:text-3xl">{s.title}</h3>
                <p className="mt-4 max-w-lg leading-relaxed text-muted">{s.body}</p>
                <div className="clay mt-8 overflow-hidden !rounded-[20px]">
                  <Artefact />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
