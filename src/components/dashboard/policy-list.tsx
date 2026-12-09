"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { policies as initial, type Policy } from "@/data/platform";
import { cn, formatNumber } from "@/lib/utils";

const modeStyle: Record<Policy["mode"], string> = {
  block: "border-brand/40 text-brand-light",
  redact: "border-border-strong text-silver",
  monitor: "border-border-strong text-muted",
};

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cn(
        "relative h-5 w-9 shrink-0 rounded-full border transition-colors",
        checked ? "border-brand bg-brand" : "border-border-strong bg-surface-2",
      )}
    >
      <span className={cn("absolute top-0.5 size-3.5 rounded-full bg-white transition-all", checked ? "left-[18px]" : "left-0.5")} />
    </button>
  );
}

/** Guardrail policies with local (mock) enable/disable state. */
export function PolicyList() {
  const [items, setItems] = useState(initial);
  const toggle = (id: string) => setItems((ps) => ps.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p)));

  return (
    <Card className="divide-y divide-border overflow-hidden">
      {items.map((p) => (
        <div key={p.id} className={cn("grid items-center gap-4 px-5 py-4 md:grid-cols-[1fr_200px_110px_90px_auto]", !p.enabled && "opacity-55")}>
          <div>
            <p className="text-sm font-medium text-fg">{p.name}</p>
            <p className="mt-0.5 text-xs text-muted">{p.description}</p>
          </div>
          <p className="text-xs text-subtle">
            <span className="block text-xs tracking-wider uppercase">Scope</span>
            <span className="text-muted">{p.scope}</span>
          </p>
          <span className={cn("w-fit rounded border px-2 py-0.5 text-xs font-medium capitalize", modeStyle[p.mode])}>{p.mode}</span>
          <p className="text-xs text-subtle">
            <span className="block text-xs tracking-wider uppercase">Hits 7d</span>
            <span className="font-mono text-fg">{formatNumber(p.hits7d)}</span>
          </p>
          <Toggle checked={p.enabled} onChange={() => toggle(p.id)} label={`Enable ${p.name}`} />
        </div>
      ))}
    </Card>
  );
}
