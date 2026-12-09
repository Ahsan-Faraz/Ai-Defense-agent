"use client";

import { useState } from "react";
import { CheckCircle2, FileCode2, Loader2, XCircle } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { SeverityBadge } from "@/components/ui/badge";
import { modelScans, type ModelScan } from "@/data/platform";
import { cn } from "@/lib/utils";

function ScanStatus({ status }: { status: ModelScan["status"] }) {
  if (status === "compliant") return <span className="flex items-center gap-1.5 text-xs text-ok"><CheckCircle2 className="size-3.5" />Compliant</span>;
  if (status === "non-compliant") return <span className="flex items-center gap-1.5 text-xs text-critical"><XCircle className="size-3.5" />Non-compliant</span>;
  return <span className="flex items-center gap-1.5 text-xs text-muted"><Loader2 className="size-3.5 animate-spin" />Scanning</span>;
}

/** Scan list on the left, selected scan's detection summary on the right. */
export function ScanExplorer() {
  const [selectedId, setSelectedId] = useState(modelScans[0].id);
  const scan = modelScans.find((s) => s.id === selectedId)!;
  const findings = scan.files.filter((f) => f.severity !== "none");

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_1.3fr]">
      <Card className="overflow-hidden">
        <CardHeader title="Recent scans" icon={<FileCode2 className="size-4" />} />
        <ul className="divide-y divide-border">
          {modelScans.map((s) => (
            <li key={s.id}>
              <button
                onClick={() => setSelectedId(s.id)}
                className={cn(
                  "relative grid w-full grid-cols-[1fr_auto] gap-1 px-4 py-3.5 text-left transition-colors",
                  s.id === selectedId ? "bg-surface-2" : "hover:bg-surface-2/50",
                )}
              >
                {s.id === selectedId && <span className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-brand" />}
                <span className="font-mono text-sm text-fg">{s.model}</span>
                <ScanStatus status={s.status} />
                <span className="text-xs text-subtle">{s.id} · {s.format}</span>
                <span className="text-right text-xs text-subtle">{s.completed}</span>
              </button>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="overflow-hidden">
        <CardHeader title={`Detection summary — ${scan.model}`} action={<ScanStatus status={scan.status} />} />
        <dl className="grid grid-cols-2 gap-px border-b border-border bg-border text-sm sm:grid-cols-4">
          {[
            ["Scan", scan.id],
            ["Source", scan.source],
            ["Format", scan.format],
            ["Findings", String(findings.length)],
          ].map(([k, v]) => (
            <div key={k} className="bg-surface px-4 py-3">
              <dt className="text-xs text-subtle">{k}</dt>
              <dd className="mt-0.5 truncate font-mono text-xs text-fg" title={v}>{v}</dd>
            </div>
          ))}
        </dl>
        {scan.files.length === 0 ? (
          <p className="px-4 py-12 text-center text-sm text-subtle">Scan in progress — results will appear here.</p>
        ) : (
          <ul className="divide-y divide-border">
            {scan.files.map((f) => (
              <li key={f.path} className="flex items-start justify-between gap-4 px-4 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-fg">{f.path}</p>
                  <p className="mt-1 text-xs text-muted">{f.finding ?? "No issues found"}</p>
                </div>
                {f.severity === "none" ? (
                  <span className="text-xs text-subtle">Clean</span>
                ) : (
                  <SeverityBadge severity={f.severity} />
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
