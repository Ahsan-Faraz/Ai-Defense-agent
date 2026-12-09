import { ThreatGlobe } from "@/components/shared/threat-globe";
import { Pill } from "@/components/ui/badge";
import { threatFeedCounters } from "@/data/mock";
import { formatNumber } from "@/lib/utils";

const floating = [
  { label: "support-copilot", status: "Injection blocked", className: "left-[6%] top-[28%]" },
  { label: "rag-retriever", status: "PII redacted", className: "right-[4%] top-[18%]" },
  { label: "procure-bot", status: "Tool call denied", className: "right-[10%] bottom-[22%]" },
];

export function GlobeSection() {
  return (
    <section id="threats" className="relative overflow-hidden py-20 md:py-24">
      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <Pill className="mx-auto">Live global threat map</Pill>
        <h2 className="mt-5 text-4xl font-medium tracking-tight sm:text-6xl">
          Revealing AI threats, <br />
          <span className="text-brand">securing your future</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
          Every arc is an attack against an AI system somewhere in the world. Aegis agents see them
          the moment they happen — and stop them before they land.
        </p>

        <div className="relative mx-auto mt-12 max-w-[640px]">
          <ThreatGlobe />
          {floating.map((f) => (
            <div
              key={f.label}
              className={`absolute hidden rounded-lg border border-border-strong bg-surface px-3 py-2 text-left sm:block ${f.className}`}
            >
              <p className="font-mono text-xs text-fg">{f.label}</p>
              <p className="flex items-center gap-1.5 text-xs text-brand">
                <span className="size-1.5 rounded-full bg-brand" />
                {f.status}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-6 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
          {threatFeedCounters.map((c) => (
            <div key={c.code} className="bg-surface px-4 py-4">
              <p className="font-mono text-lg text-fg tabular-nums">{formatNumber(c.value)}</p>
              <p className="mt-1 font-mono text-xs font-semibold tracking-wider" style={{ color: c.color }}>
                {c.code}
              </p>
              <p className="text-xs text-subtle">{c.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
