import { Reveal } from "@/components/shared/reveal";

const results = [
  { value: "93%", label: "fewer prompt-injection incidents in the first quarter" },
  { value: "11 ms", label: "added latency at p95, inline on every request" },
  { value: "3 wks", label: "from first call to every LLM app protected" },
];

/** Full-width statement section — deliberately breaks the heading/text grid rhythm. */
export function Testimonial() {
  return (
    <section className="border-y border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <p className="font-mono text-xs text-brand">/ in production</p>
          <blockquote className="mt-8">
            <p className="font-serif text-3xl leading-[1.2] tracking-[-0.01em] text-fg sm:text-5xl sm:leading-[1.15]">
              “We had guardrails in a prompt and hoped for the best. Aegis caught a live injection in our claims
              assistant in its first hour — <span className="text-subtle">and it hasn&apos;t needed a human since.</span>”
            </p>
            <footer className="mt-10 flex items-center gap-4">
              <span className="grid size-11 place-items-center rounded-full border border-border-strong bg-surface-2 text-sm font-medium text-silver">
                PR
              </span>
              <span>
                <span className="block text-sm font-medium text-fg">Priya Raman</span>
                <span className="block text-sm text-subtle">CISO, Northwind Health</span>
              </span>
            </footer>
          </blockquote>
        </Reveal>
        <Reveal delay={100} className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
          {results.map((r) => (
            <div key={r.value} className="bg-bg p-6 sm:p-8">
              <p className="text-4xl font-medium tracking-[-0.03em] tabular-nums">{r.value}</p>
              <p className="mt-2 text-sm text-muted">{r.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
