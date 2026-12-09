import { ArrowUpRight } from "lucide-react";
import { HeroBackdrop } from "@/components/landing/hero-backdrop";
import { LiveCounter } from "@/components/landing/live-counter";
import { ButtonLink } from "@/components/ui/button";

const stops = ["Prompt injection", "Jailbreaks", "Data leakage", "Rogue agents", "Model theft"];

const metrics = [
  ["184 ms", "to stop an attack"],
  ["99.2%", "detection accuracy"],
  ["2.4M", "prompts inspected daily"],
  ["0", "model changes needed"],
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <HeroBackdrop />

      <div className="relative mx-auto flex min-h-[100svh] max-w-5xl flex-col items-center justify-center px-6 pt-28 pb-12 text-center">
        <p
          className="hero-in inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-bg py-1 pr-3.5 pl-2 text-xs text-muted"
          style={{ animationDelay: "0ms" }}
        >
          <span className="flex items-center gap-1.5 rounded-full bg-critical/12 px-2 py-0.5 text-xs font-medium tracking-wide text-critical uppercase">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-critical opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-critical" />
            </span>
            Live
          </span>
          <span>
            <LiveCounter start={12847} /> attacks on AI blocked today
          </span>
        </p>

        <h1
          className="hero-in mt-8 text-[2.5rem] leading-[1.04] text-balance font-semibold tracking-[-0.04em] text-fg sm:text-7xl lg:text-[5rem]"
          style={{ animationDelay: "90ms" }}
        >
          Your AI is the new <br className="hidden sm:block" />
          attack surface. <br className="hidden sm:block" />
          <span className="text-subtle">We defend it.</span>
        </h1>

        <p
          className="hero-in mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
          style={{ animationDelay: "180ms" }}
        >
          Aegis is an autonomous security agent that sits between your users and your models —
          stopping prompt injection, jailbreaks, data leaks and rogue agents in milliseconds, before
          they ever reach your AI.
        </p>

        <div className="hero-in mt-10 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "270ms" }}>
          <ButtonLink href="/dashboard" className="h-12 px-7 text-[15px]">
            Book a demo <ArrowUpRight className="size-4" />
          </ButtonLink>
          <ButtonLink href="#how" variant="secondary" className="h-12 bg-bg px-7 text-[15px]">
            See how it works
          </ButtonLink>
        </div>

        <ul
          className="hero-in mt-12 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm text-muted"
          style={{ animationDelay: "360ms" }}
        >
          <li className="mr-1 text-xs tracking-wider text-subtle uppercase">Stops</li>
          {stops.map((s) => (
            <li key={s} className="rounded-full border border-border bg-bg px-3 py-1">
              {s}
            </li>
          ))}
        </ul>

        <dl
          className="hero-in mt-14 grid w-full max-w-4xl grid-cols-2 border-t border-border sm:grid-cols-4"
          style={{ animationDelay: "450ms" }}
        >
          {metrics.map(([v, l]) => (
            <div key={l} className="px-4 pt-6">
              <dt className="text-3xl font-medium tracking-tight text-fg tabular-nums">{v}</dt>
              <dd className="mt-1 text-xs text-subtle">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
