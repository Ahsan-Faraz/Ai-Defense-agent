import Link from "next/link";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/lib/site-config";

const columns = [
  { title: "Platform", links: ["Runtime protection", "Model scanning", "Agent guardrails", "Red teaming", "Threat intelligence"] },
  { title: "Resources", links: ["Documentation", "AI threat report 2026", "MITRE ATLAS guide", "Changelog", "Status"] },
  { title: "Company", links: ["About", "Careers", "Security", "Contact"] },
];

const compliance = ["SOC 2 Type II", "ISO 27001", "GDPR", "HIPAA ready"];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div className="mx-auto max-w-7xl px-6 pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{siteConfig.description}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted">
              <span className="size-1.5 rounded-full bg-ok" /> All systems operational
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-medium tracking-wider text-subtle uppercase">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link href="#" className="text-sm text-muted transition-colors hover:text-fg">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border py-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-2">
            {compliance.map((c) => (
              <li key={c} className="rounded border border-border px-2 py-0.5">
                {c}
              </li>
            ))}
          </ul>
          <div className="flex gap-5">
            <Link href="#" className="hover:text-fg">Privacy</Link>
            <Link href="#" className="hover:text-fg">Terms</Link>
            <Link href="#" className="hover:text-fg">DPA</Link>
          </div>
        </div>
      </div>

      {/* oversized wordmark */}
      <p
        aria-hidden
        className="pointer-events-none -mb-[0.22em] text-center text-[22vw] leading-none font-semibold tracking-[-0.06em] text-surface-2 select-none"
      >
        aegis
      </p>
    </footer>
  );
}
