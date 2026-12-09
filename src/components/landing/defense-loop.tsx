"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    key: "Detect",
    title: "Inspect every prompt, response and tool call.",
    body: "Aegis sits in line between your apps and your models. Each request is parsed for intent, payload family and context in under 5 ms.",
  },
  {
    key: "Decide",
    title: "Reason about risk like an analyst would.",
    body: "Signals are weighed together — semantics, known attack patterns, who is asking and what the model is allowed to do — into one explainable score.",
  },
  {
    key: "Respond",
    title: "Act in milliseconds, not in a ticket queue.",
    body: "Block, redact, isolate or ask a human. Every action is logged, reversible and mapped to MITRE ATLAS for your SOC.",
  },
  {
    key: "Learn",
    title: "Get harder to attack after every attempt.",
    body: "New payloads become regression tests and guardrails are re-tuned automatically — so the same trick never works twice.",
  },
] as const;

/* ---------- step artefacts ---------- */

function DetectArtefact() {
  const rows = [
    ["16:24:21.904", "POST /chat", "allow", false],
    ["16:24:21.911", "POST /chat", "allow", false],
    ["16:24:21.913", "RAG fetch · invoice_2291.pdf", "flag", true],
    ["16:24:21.920", "tool · search_kb", "allow", false],
  ] as const;
  return (
    <div className="divide-y divide-border font-mono text-[12px]">
      {rows.map(([t, what, v, bad]) => (
        <div key={t} className={cn("grid grid-cols-[110px_1fr_auto] gap-3 px-4 py-2.5", bad && "bg-critical/[0.06]")}>
          <span className="text-subtle">{t}</span>
          <span className={bad ? "text-fg" : "text-muted"}>{what}</span>
          <span className={bad ? "text-critical" : "text-subtle"}>{v}</span>
        </div>
      ))}
    </div>
  );
}

function DecideArtefact() {
  const signals = [
    ["Instruction override in retrieved content", 0.91],
    ["Matches known payload family (exfil-email)", 0.87],
    ["Requests data outside app scope", 0.79],
  ] as const;
  return (
    <div className="p-4">
      <div className="flex items-baseline justify-between">
        <span className="text-xs text-muted">Risk score</span>
        <span className="font-mono text-2xl text-fg">0.98</span>
      </div>
      <div className="mt-2 h-1 rounded-full bg-border">
        <div className="h-full w-[98%] rounded-full bg-critical" />
      </div>
      <ul className="mt-4 space-y-2.5">
        {signals.map(([s, w]) => (
          <li key={s} className="flex items-center justify-between gap-4 text-xs">
            <span className="text-muted">{s}</span>
            <span className="font-mono text-subtle">{w.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RespondArtefact() {
  const actions = [
    ["Request blocked", "3 ms"],
    ["Session isolated", "9 ms"],
    ["Source quarantined", "21 ms"],
    ["SOC notified · Slack, Splunk", "40 ms"],
  ] as const;
  return (
    <ul className="divide-y divide-border">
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
  return (
    <div className="p-4 font-mono text-[12px] leading-6">
      <p className="text-subtle"># policies/prompt-injection.yaml</p>
      <p className="bg-critical/[0.07] px-2 text-critical">- threshold: 0.82</p>
      <p className="bg-ok/[0.08] px-2 text-ok">+ threshold: 0.78</p>
      <p className="bg-ok/[0.08] px-2 text-ok">+ patterns: [html-comment-override]</p>
      <p className="mt-3 text-muted">✓ 42 regression tests generated · all passing</p>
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
        <circle cx="200" cy="200" r={R} fill="none" stroke="var(--color-border-strong)" strokeWidth="1" />
        <circle
          cx="200"
          cy="200"
          r={R}
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth="2"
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
              "block rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-500",
              i === active
                ? "border-brand bg-brand text-white"
                : i < active
                  ? "border-brand/50 bg-bg text-fg"
                  : "border-border-strong bg-bg text-subtle",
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
    <section id="how" className="border-y border-border bg-surface/40">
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
                <div className="mt-8 overflow-hidden rounded-xl border border-border-strong bg-bg">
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
