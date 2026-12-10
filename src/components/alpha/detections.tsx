"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Ban, Check, ChevronRight, Clock, Cpu, FileSearch, HelpCircle, Lightbulb, ListChecks, ShieldAlert, X } from "lucide-react";
import { IdChip } from "@/components/alpha/live";
import { PageTitle, RuleTag, SeverityTag, SideLabel, VerdictTag } from "@/components/alpha/ui";
import { Segmented } from "@/components/dashboard/segmented";
import { ruleInfo, type Alert } from "@/data/alpha";
import { ago, clock, useAlpha } from "@/hooks/use-alpha";
import { cn, formatNumber } from "@/lib/utils";

const sevFilters = ["all", "high", "medium", "low"] as const;
const sourceFilters = ["all", "network", "audit"] as const;

export function DetectionsView() {
  const s = useAlpha();
  const live = s.now !== null;
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [sev, setSev] = useState<(typeof sevFilters)[number]>("all");
  const [source, setSource] = useState<(typeof sourceFilters)[number]>("all");
  const selectedId = params.get("alert");
  const selected = s.alerts.find((a) => a.incident_id === selectedId) ?? null;

  const open = (a: Alert) => router.replace(`${pathname}?alert=${encodeURIComponent(a.incident_id)}`, { scroll: false });
  const close = useCallback(() => router.replace(pathname, { scroll: false }), [router, pathname]);

  const rows = s.alerts.filter((a) => (sev === "all" || a.severity === sev) && (source === "all" || ruleInfo[a.rule_id].side === source));

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <PageTitle title="Detections" description="Every alert from the sensor and audit rules, with the AI's read of it. Open one to see the evidence." />

      <div className="flex flex-wrap items-center gap-2">
        <Segmented options={sevFilters} value={sev} onChange={setSev} />
        <Segmented options={sourceFilters} value={source} onChange={setSource} />
        <span className="ml-auto text-xs text-subtle tabular-nums">
          {rows.length} of {s.alerts.length} shown · last 100 kept
        </span>
      </div>

      <section className="glass-card overflow-hidden rounded-2xl">
        <table className="w-full table-fixed text-sm">
          <thead className="border-b border-white/[0.08] text-left text-xs text-muted">
            <tr>
              <th className="w-[92px] px-4 py-3 font-normal sm:w-[110px] sm:px-5">Time</th>
              <th className="hidden w-[96px] py-3 font-normal md:table-cell">Severity</th>
              <th className="px-3 py-3 font-normal">Detection</th>
              <th className="hidden w-[30%] py-3 font-normal lg:table-cell">Source → target</th>
              <th className="hidden w-[170px] py-3 font-normal sm:table-cell">AI verdict</th>
              <th className="w-10" />
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {rows.map((a) => (
              <tr
                key={a.incident_id}
                onClick={() => open(a)}
                className={cn("cursor-pointer transition-colors hover:bg-white/[0.03]", selected?.incident_id === a.incident_id && "bg-brand/[0.07]")}
              >
                <td className="px-4 py-3 align-top sm:px-5">
                  <span className="font-mono text-xs text-fg tabular-nums">{clock(a.alerted_at, live)}</span>
                  <span className="mt-0.5 block text-xs text-subtle">{ago(a.alerted_at, s.now)}</span>
                </td>
                <td className="hidden py-3 align-top md:table-cell">
                  <SeverityTag severity={a.severity} />
                </td>
                <td className="px-3 py-3 align-top">
                  <button type="button" onClick={() => open(a)} className="flex w-full min-w-0 items-center gap-2 text-left">
                    <span className="md:hidden">
                      <SeverityTag severity={a.severity} compact />
                    </span>
                    <RuleTag rule={a.rule_id} full />
                  </button>
                  <p className="mt-1 line-clamp-1 text-xs text-subtle">{a.observation}</p>
                </td>
                <td className="hidden py-3 align-top lg:table-cell">
                  <p className="truncate font-mono text-xs text-muted">{a.src_ip}</p>
                  <p className="truncate font-mono text-xs text-subtle">→ {a.dst}</p>
                </td>
                <td className="hidden py-3 align-top sm:table-cell">
                  <VerdictTag assessment={a.investigation?.assessment} />
                </td>
                <td className="py-3 pr-3 align-top">
                  <ChevronRight className="size-4 text-subtle" />
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-sm text-subtle">
                  No alerts match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <AlertDrawer alert={selected} onClose={close} live={live} />
    </div>
  );
}

/* ---------------- Detail drawer ---------------- */

function AlertDrawer({ alert, onClose, live }: { alert: Alert | null; onClose: () => void; live: boolean }) {
  useEffect(() => {
    if (!alert) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [alert, onClose]);

  return (
    <>
      <div
        aria-hidden
        onClick={onClose}
        className={cn("fixed inset-0 z-40 bg-black/60 transition-opacity duration-300", alert ? "opacity-100" : "pointer-events-none opacity-0")}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Alert detail"
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-[620px] flex-col border-l border-white/[0.1] bg-[#101114] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(.2,.7,.2,1)]",
          alert ? "translate-x-0" : "translate-x-full",
        )}
      >
        {alert && <AlertDetail alert={alert} onClose={onClose} live={live} />}
      </aside>
    </>
  );
}

function AlertDetail({ alert: a, onClose, live }: { alert: Alert; onClose: () => void; live: boolean }) {
  const inv = a.investigation;
  return (
    <>
      <header className="flex items-start gap-3 border-b border-white/[0.08] px-5 py-4 sm:px-6">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <SeverityTag severity={a.severity} />
            <span className="text-xs text-subtle">·</span>
            <span className="font-mono text-xs text-muted">{clock(a.alerted_at, live)}</span>
          </div>
          <h2 className="mt-2 text-lg font-medium">{ruleInfo[a.rule_id].name}</h2>
          <p className="mt-0.5 font-mono text-xs text-subtle">
            {a.src_ip} → {a.dst}
          </p>
        </div>
        <button onClick={onClose} className="grid size-9 shrink-0 place-items-center rounded-md border border-white/[0.1] text-muted hover:text-fg" aria-label="Close detail">
          <X className="size-4" />
        </button>
      </header>

      <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
        {/* observation: untrusted text, rendered as text */}
        <section>
          <h3 className="text-xs font-medium tracking-wide text-subtle uppercase">What the sensor saw</h3>
          <p className="mt-2 rounded-lg border border-white/[0.08] bg-black/30 p-3 font-mono text-xs leading-relaxed break-words whitespace-pre-wrap text-silver">{a.observation}</p>
        </section>

        {/* two verdicts */}
        <section className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/[0.09] bg-white/[0.02] p-4">
            <SideLabel side="A" />
            <div className="mt-3 flex items-center gap-2">
              <SeverityTag severity={a.severity} />
              <span className="text-xs text-subtle">severity · {a.confidence} confidence</span>
            </div>
            <div className="mt-2">
              <RuleTag rule={a.rule_id} />
            </div>
            {a.signature && (
              <p className="mt-3 text-xs leading-relaxed text-muted">
                <span className="text-fg">{a.signature.msg}</span>
                <br />
                SID {a.signature.sid} · rev {a.signature.rev} · {a.signature.classtype} · ET {a.signature.et_severity}
              </p>
            )}
          </div>
          <div className="rounded-xl border border-brand/25 bg-brand/[0.05] p-4">
            <SideLabel side="B" />
            {inv ? (
              <>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <VerdictTag assessment={inv.assessment} />
                  <span className="text-xs text-subtle">{inv.confidence} confidence</span>
                </div>
                <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <dt className="text-subtle">Model</dt>
                    <dd className="mt-0.5 text-fg capitalize">{inv.provider}</dd>
                  </div>
                  <div>
                    <dt className="text-subtle">Tokens</dt>
                    <dd className="mt-0.5 text-fg tabular-nums">{inv.tokens ? formatNumber(inv.tokens) : "—"}</dd>
                  </div>
                  <div>
                    <dt className="text-subtle">Took</dt>
                    <dd className="mt-0.5 text-fg tabular-nums">{inv.seconds} s</dd>
                  </div>
                </dl>
              </>
            ) : (
              <p className="mt-3 text-xs text-muted">Not investigated yet. The AI picks up new incidents on its next cycle.</p>
            )}
          </div>
        </section>

        {a.signature && !a.signature.may_block && (
          <p className="flex gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] p-3 text-xs text-muted">
            <HelpCircle className="mt-px size-4 shrink-0 text-subtle" />
            Recorded but not blocked: ET rates this signature {a.signature.et_severity}, so it is record-only.
          </p>
        )}

        {a.response && a.response.outcome !== "recorded" && <ResponseTimeline r={a.response} />}

        {inv && (
          <>
            <InvSection icon={FileSearch} title="What was observed">
              <ul className="space-y-3">
                {inv.observed_facts.map((f) => (
                  <li key={f.claim} className="text-sm leading-relaxed text-fg">
                    {f.claim}
                    <span className="mt-1.5 flex flex-wrap gap-1.5">
                      {f.evidence_ids.map((id) => (
                        <IdChip key={id} id={id} />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </InvSection>
            <InvSection icon={Lightbulb} title="What might explain it">
              <Bullets items={inv.hypotheses} />
            </InvSection>
            <InvSection icon={HelpCircle} title="What is unknown">
              <Bullets items={inv.unknowns} />
            </InvSection>
            <InvSection icon={ListChecks} title="What to do">
              <Bullets items={inv.recommended_actions} />
            </InvSection>
            <InvSection icon={Cpu} title={`How the AI investigated · ${inv.tool_trace.length} read-only steps`}>
              <ol className="relative space-y-3 border-l border-white/[0.1] pl-5">
                {inv.tool_trace.map((t, i) => (
                  <li key={i} className="relative">
                    <span className="absolute top-1.5 -left-[24.5px] size-2 rounded-full border border-brand bg-[#101114]" />
                    <p className="font-mono text-xs text-fg">
                      {t.tool}
                      <span className="text-subtle">({t.args})</span>
                    </p>
                    <p className="text-xs text-muted">{t.outcome}</p>
                  </li>
                ))}
              </ol>
            </InvSection>
          </>
        )}

        <section className="flex flex-wrap gap-x-6 gap-y-3 border-t border-white/[0.08] pt-4 text-xs text-subtle">
          <span className="flex min-w-0 items-center gap-2">
            Incident <IdChip id={a.incident_id} />
          </span>
          <span className="flex min-w-0 items-center gap-2">
            Evidence <IdChip id={a.evidence_id} />
          </span>
        </section>
      </div>
    </>
  );
}

function ResponseTimeline({ r }: { r: NonNullable<Alert["response"]> }) {
  const steps = [
    { label: "Detected", t: "0.0 s", icon: ShieldAlert, done: true },
    { label: r.outcome === "pending" ? "Held for approval" : "Block requested", t: `${r.requested_s.toFixed(1)} s`, icon: r.outcome === "pending" ? Clock : Ban, done: true },
    { label: "Router enforced", t: r.enforced_s !== null ? `${r.enforced_s.toFixed(1)} s` : "waiting", icon: Check, done: r.enforced_s !== null },
  ];
  return (
    <section>
      <h3 className="text-xs font-medium tracking-wide text-subtle uppercase">Response</h3>
      <ol className="mt-3 grid grid-cols-3 gap-2">
        {steps.map((st, i) => (
          <li key={st.label} className="relative">
            {i > 0 && <span className={cn("absolute top-4 right-1/2 left-[-50%] h-px", st.done ? "bg-brand" : "bg-white/[0.12]")} />}
            <span
              className={cn(
                "relative mx-auto grid size-8 place-items-center rounded-full border",
                st.done ? "border-brand bg-brand/15 text-brand-light" : "border-white/[0.15] bg-[#101114] text-subtle",
              )}
            >
              <st.icon className="size-3.5" />
            </span>
            <p className="mt-2 text-center text-xs text-fg">{st.label}</p>
            <p className="text-center font-mono text-xs text-subtle">{st.t}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function InvSection({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-2.5 flex items-center gap-2 text-xs font-medium tracking-wide text-brand-light uppercase">
        <Icon className="size-3.5" />
        {title}
      </h3>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5 text-sm leading-relaxed text-fg">
          <span className="mt-2 size-1 shrink-0 rounded-full bg-muted" />
          {t}
        </li>
      ))}
    </ul>
  );
}
