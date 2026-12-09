import { ArrowUpRight, Boxes, Code2, Network } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { ButtonLink } from "@/components/ui/button";

const deploy = [
  { icon: Code2, title: "SDK", body: "Python & TypeScript, one line" },
  { icon: Network, title: "AI gateway", body: "Drop-in proxy for any provider" },
  { icon: Boxes, title: "Your VPC", body: "Kubernetes sidecar, no data egress" },
];

export function Cta() {
  return (
    <section id="cta" className="border-t border-border">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center [&>*]:min-w-0">
        <Reveal>
          <p className="font-mono text-xs text-brand">/ get started</p>
          <h2 className="mt-4 text-4xl leading-[1.04] font-semibold tracking-[-0.035em] sm:text-6xl">
            Ship AI features.
            <br />
            <span className="text-subtle">Not new attack surface.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg text-muted">
            Put Aegis in front of your models this afternoon. No retraining, no model changes, and
            your first threat report by tomorrow morning.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/dashboard" className="h-11 px-6">
              Book a demo <ArrowUpRight className="size-4" />
            </ButtonLink>
            <ButtonLink href="/dashboard" variant="secondary" className="h-11 px-6">
              Explore the dashboard
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]">
            <div className="flex items-center gap-1 border-b border-border px-3 pt-3 text-xs">
              <span className="rounded-t-md border-x border-t border-border-strong bg-bg px-3 py-1.5 text-fg">app.ts</span>
              <span className="px-3 py-1.5 text-subtle">app.py</span>
            </div>
            <pre className="bg-bg p-4 font-mono text-[13px] leading-6 break-words whitespace-pre-wrap sm:overflow-x-auto sm:p-5 sm:leading-7 sm:break-normal sm:whitespace-pre">
              <code>
                <span className="text-subtle">{"// 1. wrap your existing client\n"}</span>
                <span className="text-brand-light">import</span>
                <span className="text-fg">{" { aegis } "}</span>
                <span className="text-brand-light">from</span>
                <span className="text-silver">{' "@aegis/guard"'}</span>
                <span className="text-fg">{";\n\n"}</span>
                <span className="text-brand-light">const</span>
                <span className="text-fg">{" llm = aegis."}</span>
                <span className="text-silver">protect</span>
                <span className="text-fg">{"(anthropic, {\n  policy: "}</span>
                <span className="text-silver">{'"strict"'}</span>
                <span className="text-fg">{",\n});\n\n"}</span>
                <span className="text-subtle">{"// 2. that's it — every call is now inspected\n"}</span>
                <span className="text-brand-light">await</span>
                <span className="text-fg">{" llm.messages."}</span>
                <span className="text-silver">create</span>
                <span className="text-fg">{"({ ... });"}</span>
              </code>
            </pre>
            <div className="grid divide-y divide-border border-t border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {deploy.map(({ icon: Icon, title, body }) => (
                <div key={title} className="p-4">
                  <Icon className="size-4 text-brand" />
                  <p className="mt-3 text-sm font-medium">{title}</p>
                  <p className="mt-0.5 text-xs text-subtle">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
