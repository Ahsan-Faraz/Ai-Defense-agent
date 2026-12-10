import { ArrowUpRight, Bot, Radar, Router } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { ButtonLink } from "@/components/ui/button";

const deploy = [
  { icon: Radar, title: "Sensor", body: "Suricata on a mirror port" },
  { icon: Bot, title: "Agent", body: "Runs inside your network" },
  { icon: Router, title: "Router", body: "Blocks expire on their own" },
];

export function Cta() {
  return (
    <section id="cta">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center [&>*]:min-w-0">
        <Reveal>
          <p className="font-mono text-xs text-brand">/ get started</p>
          <h2 className="mt-4 text-4xl leading-[1.04] font-semibold tracking-[-0.035em] sm:text-6xl">
            An analyst on every alert.
            <br />
            <span className="text-subtle">Starting tonight.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg text-muted">
            Point the sensor at your traffic, declare what is allowed to talk, and start in Dry run.
            Switch to Approve or Auto when you trust what you see.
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
          <div className="clay overflow-hidden !rounded-[28px] p-2">
            <div className="flex items-center gap-2 px-4 pt-3 pb-3 text-xs">
              <span className="clay-raised rounded-full px-3 py-1.5 font-mono text-fg">alpha-shield.yaml</span>
            </div>
            <pre className="clay-well rounded-[20px] p-4 font-mono text-[13px] leading-6 break-words whitespace-pre-wrap sm:overflow-x-auto sm:p-5 sm:leading-7 sm:break-normal sm:whitespace-pre">
              <code>
                <span className="text-subtle">{"# what the agent may do\n"}</span>
                <span className="text-brand-light">mode</span>
                <span className="text-fg">{": "}</span>
                <span className="text-silver">{"dry-run"}</span>
                <span className="text-subtle">{"   # then approve, then auto\n"}</span>
                <span className="text-brand-light">sensor</span>
                <span className="text-fg">{":\n  interface: "}</span>
                <span className="text-silver">{"mirror0"}</span>
                <span className="text-fg">{"\n  rules: "}</span>
                <span className="text-silver">{"emerging-threats"}</span>
                <span className="text-fg">{"\n"}</span>
                <span className="text-brand-light">block</span>
                <span className="text-fg">{":\n  router: "}</span>
                <span className="text-silver">{"edge-rtr-01"}</span>
                <span className="text-fg">{"\n  ttl: "}</span>
                <span className="text-silver">{"30m"}</span>
                <span className="text-fg">{"\n  never: ["}</span>
                <span className="text-silver">{"records-db, audit-log"}</span>
                <span className="text-fg">{"]"}</span>
              </code>
            </pre>
            <div className="grid gap-2 pt-2 sm:grid-cols-3">
              {deploy.map(({ icon: Icon, title, body }) => (
                <div key={title} className="clay-raised rounded-[18px] p-4">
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
