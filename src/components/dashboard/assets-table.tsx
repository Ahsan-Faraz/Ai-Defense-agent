"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Segmented } from "@/components/dashboard/segmented";
import { Card } from "@/components/ui/card";
import { assets } from "@/data/platform";
import { cn } from "@/lib/utils";

const types = ["All", "LLM App", "Model", "AI Agent", "Endpoint", "Dataset"] as const;

function riskTone(r: number) {
  if (r >= 80) return "bg-critical";
  if (r >= 60) return "bg-high";
  if (r >= 40) return "bg-medium";
  return "bg-slate";
}

export function AssetsTable() {
  const [type, setType] = useState<(typeof types)[number]>("All");
  const [q, setQ] = useState("");

  const rows = useMemo(
    () =>
      assets.filter(
        (a) => (type === "All" || a.type === type) && a.name.toLowerCase().includes(q.toLowerCase()),
      ),
    [type, q],
  );

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
        <Segmented options={types} value={type} onChange={setType} />
        <label className="flex items-center gap-2 rounded-md border border-white/[0.06] bg-black/25 px-3 py-1.5 text-sm text-subtle">
          <Search className="size-4" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter assets"
            className="w-44 bg-transparent text-fg outline-none placeholder:text-subtle"
          />
        </label>
      </div>
      <table className="w-full table-fixed text-left text-sm">
        <thead className="text-xs tracking-wider text-subtle uppercase">
          <tr className="border-b border-border">
            <th className="w-[34%] px-5 py-2.5 font-medium">Asset</th>
            <th className="hidden w-[14%] px-3 py-2.5 font-medium xl:table-cell">Environment</th>
            <th className="hidden w-[14%] px-3 py-2.5 font-medium 2xl:table-cell">Owner</th>
            <th className="w-[18%] px-3 py-2.5 font-medium">Risk</th>
            <th className="w-[18%] px-3 py-2.5 font-medium">Protection</th>
            <th className="hidden w-[12%] px-3 py-2.5 pr-5 font-medium lg:table-cell">Last seen</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((a) => (
            <tr key={a.id} className="hover:bg-surface-2/50">
              <td className="px-5 py-3">
                <p className="truncate font-mono text-xs text-fg">{a.name}</p>
                <p className="truncate text-xs text-subtle">
                  {a.type} · {a.provider}
                </p>
              </td>
              <td className="hidden px-3 py-3 xl:table-cell">
                <span className="rounded border border-border px-1.5 py-0.5 text-xs text-muted capitalize">{a.environment}</span>
              </td>
              <td className="hidden truncate px-3 py-3 text-muted 2xl:table-cell">{a.owner}</td>
              <td className="px-3 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-full max-w-14 overflow-hidden rounded-full bg-border">
                    <div className={cn("h-full rounded-full", riskTone(a.risk))} style={{ width: `${a.risk}%` }} />
                  </div>
                  <span className="font-mono text-xs text-muted">{a.risk}</span>
                </div>
              </td>
              <td className="px-3 py-3">
                {a.protected ? (
                  <span className="flex items-center gap-1.5 truncate text-xs text-fg"><span className="size-1.5 shrink-0 rounded-full bg-ok" />Protected</span>
                ) : (
                  <span className="flex items-center gap-1.5 truncate text-xs text-high"><span className="size-1.5 shrink-0 rounded-full bg-high" />Unprotected</span>
                )}
              </td>
              <td className="hidden truncate px-3 py-3 pr-5 text-xs text-subtle lg:table-cell">{a.lastSeen}</td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr><td colSpan={6} className="px-4 py-10 text-center text-sm text-subtle">No assets match this filter.</td></tr>
          )}
        </tbody>
      </table>
    </Card>
  );
}
