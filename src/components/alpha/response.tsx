"use client";

import { useState } from "react";
import { Ban, Check, Plus, Sparkles, Trash2, X } from "lucide-react";
import { AgentStatus } from "@/components/alpha/live";
import { PageTitle, Widget } from "@/components/alpha/ui";
import { eventInfo, modeInfo, ruleInfo, type Mode } from "@/data/alpha";
import { ago, clock, commands, countdown, useAlpha } from "@/hooks/use-alpha";
import { cn } from "@/lib/utils";

const toneClass = {
  brand: "bg-brand",
  ok: "bg-ok",
  warn: "bg-high",
  bad: "bg-critical",
  muted: "bg-slate",
} as const;

export function ResponseView() {
  const s = useAlpha();
  const live = s.now !== null;

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <PageTitle title="Response" description="How the agent acts on detections, and where a human decides.">
        <AgentStatus />
      </PageTitle>

      {/* mode */}
      <section aria-label="Response mode" className="grid gap-3 md:grid-cols-3">
        {(Object.keys(modeInfo) as Mode[]).map((m) => {
          const on = s.mode === m;
          return (
            <button
              key={m}
              onClick={() => commands.setMode(m)}
              aria-pressed={on}
              className={cn(
                "glass-card flex items-start gap-3 rounded-2xl p-4 text-left transition-colors",
                on ? "!border-brand/60 !bg-brand/[0.08]" : "hover:!border-white/20",
              )}
            >
              <span className={cn("mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border", on ? "border-brand" : "border-border-strong")}>
                {on && <span className="size-2 rounded-full bg-brand" />}
              </span>
              <span>
                <span className="block text-sm font-medium text-fg">{modeInfo[m].label}</span>
                <span className="mt-0.5 block text-xs text-muted">{modeInfo[m].blurb}</span>
              </span>
            </button>
          );
        })}
      </section>

      <div className="grid gap-4 xl:grid-cols-2">
        {/* pending */}
        <Widget
          title="Awaiting your approval"
          hint="Blocks the safety rules held back"
          action={<Count n={s.pending.length} tone={s.pending.length ? "warn" : undefined} />}
        >
          {s.pending.length === 0 ? (
            <Empty>Nothing is waiting. New held blocks appear here.</Empty>
          ) : (
            <ul className="space-y-3">
              {s.pending.map((p) => (
                <li key={p.id} className="rounded-xl border border-high/25 bg-high/[0.04] p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-base text-fg">{p.ip}</p>
                      <p className="mt-0.5 text-xs text-subtle">
                        {ruleInfo[p.trigger].name} · block for {Math.round(p.ttl_seconds / 60)} min · {ago(p.created_at, s.now) || clock(p.created_at, live, false)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => commands.reject(p.id)} className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/[0.12] px-3 text-sm text-muted hover:text-fg">
                        <X className="size-4" /> Reject
                      </button>
                      <button onClick={() => commands.approve(p.id)} className="inline-flex h-9 items-center gap-1.5 rounded-md bg-brand px-3 text-sm font-medium text-white hover:bg-brand-strong">
                        <Check className="size-4" /> Approve block
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted">
                    <span className="text-high">Held because </span>
                    {p.held_because}.
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Widget>

        {/* active blocks */}
        <Widget title="Active blocks" hint="Enforced at the router, with time left" action={<Count n={s.blocks.length} />} bodyClassName="px-3 pb-3 pt-3">
          {s.blocks.length === 0 ? (
            <Empty>No IPs are blocked right now.</Empty>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {s.blocks.map((b) => {
                const left = s.now !== null && b.expires_ms ? (b.expires_ms - s.now) / 1000 : b.enforcer_expires_in;
                const pct = Math.max(0, Math.min(1, left / b.ttl_seconds));
                return (
                  <li key={b.ip} className="flex items-center gap-3 px-2 py-3">
                    <Ring pct={pct} />
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm text-fg">{b.ip}</span>
                        {b.enforced ? (
                          <span className="text-xs text-ok">Enforced</span>
                        ) : (
                          <span className="text-xs text-high">Waiting for router</span>
                        )}
                        {b.review_flagged && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-brand/40 px-1.5 py-px text-[11px] text-brand-light" title="The AI thinks this may be benign">
                            <Sparkles className="size-3" /> Review
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-xs text-subtle">
                        {b.source === "auto" ? "Auto" : "Operator"} · <span className="font-mono tabular-nums text-muted">{countdown(left)}</span> left of {Math.round(b.ttl_seconds / 60)} min
                      </p>
                    </div>
                    <button onClick={() => commands.unblock(b.ip)} className="inline-flex h-8 shrink-0 items-center rounded-md border border-white/[0.12] px-2.5 text-xs text-muted hover:border-white/25 hover:text-fg">
                      Unblock
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Widget>
      </div>

      <div className="grid gap-4 xl:grid-cols-[2fr_3fr]">
        <Blacklist list={s.blacklist} />

        <Widget title="Action timeline" hint="Every decision the response engine made" bodyClassName="pt-3">
          <ol className="relative space-y-0">
            {s.actions.slice(0, 12).map((a) => (
              <li key={a.id} className="grid grid-cols-[64px_14px_1fr] items-start gap-3 py-2 sm:grid-cols-[76px_14px_1fr]">
                <span className="font-mono text-xs text-subtle tabular-nums">{clock(a.at, live)}</span>
                <span className="flex h-full flex-col items-center">
                  <span className={cn("mt-1 size-2 rounded-full", toneClass[eventInfo[a.event].tone])} />
                </span>
                <p className="min-w-0 text-sm text-fg">
                  {eventInfo[a.event].label}
                  {a.ip && <span className="ml-1.5 font-mono text-xs text-muted">{a.ip}</span>}
                  {a.why && <span className="block truncate text-xs text-subtle">{a.why}</span>}
                </p>
              </li>
            ))}
          </ol>
        </Widget>
      </div>
    </div>
  );
}

function Blacklist({ list }: { list: string[] }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  return (
    <Widget title="Blacklist" hint="Permanent blocks that never expire" action={<Count n={list.length} />}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const err = commands.addBlacklist(value);
          setError(err);
          if (!err) setValue("");
        }}
        className="flex gap-2"
      >
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="IP or CIDR, e.g. 203.0.113.7"
          aria-label="IP or CIDR to blacklist"
          className="h-10 min-w-0 flex-1 rounded-md border border-white/[0.12] bg-black/30 px-3 font-mono text-sm text-fg outline-none placeholder:font-sans placeholder:text-subtle focus:border-brand/60"
        />
        <button type="submit" className="inline-flex h-10 items-center gap-1.5 rounded-md border border-white/[0.12] px-3 text-sm text-fg hover:border-white/25">
          <Plus className="size-4" /> Add
        </button>
      </form>
      {error && <p className="mt-2 text-xs text-critical">{error}</p>}
      <ul className="mt-4 divide-y divide-white/[0.06]">
        {list.map((ip) => (
          <li key={ip} className="flex items-center gap-3 py-2.5">
            <Ban className="size-4 text-critical" />
            <span className="flex-1 font-mono text-sm text-fg">{ip}</span>
            <button onClick={() => commands.removeBlacklist(ip)} className="grid size-8 place-items-center rounded-md text-subtle hover:bg-white/[0.05] hover:text-fg" aria-label={`Remove ${ip}`}>
              <Trash2 className="size-4" />
            </button>
          </li>
        ))}
        {list.length === 0 && <li><Empty>The blacklist is empty.</Empty></li>}
      </ul>
    </Widget>
  );
}

function Ring({ pct }: { pct: number }) {
  const r = 14;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 36 36" className="size-9 shrink-0 -rotate-90" aria-hidden>
      <circle cx="18" cy="18" r={r} fill="none" stroke="var(--color-surface-2)" strokeWidth="4" />
      <circle cx="18" cy="18" r={r} fill="none" stroke="var(--color-critical)" strokeWidth="4" strokeDasharray={`${pct * c} ${c}`} strokeLinecap="round" />
    </svg>
  );
}

function Count({ n, tone }: { n: number; tone?: "warn" }) {
  return (
    <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium tabular-nums", tone === "warn" ? "bg-high/15 text-high" : "bg-white/[0.06] text-muted")}>{n}</span>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="py-8 text-center text-sm text-subtle">{children}</p>;
}
