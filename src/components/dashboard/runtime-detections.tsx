"use client";

import { useState } from "react";
import { ShieldAlert } from "lucide-react";
import { Segmented } from "@/components/dashboard/segmented";
import { Card, CardHeader } from "@/components/ui/card";
import { SeverityBadge, StatusBadge } from "@/components/ui/badge";
import { detections } from "@/data/mock";

const filters = ["all", "critical", "high", "medium", "low"] as const;

export function RuntimeDetections() {
  const [sev, setSev] = useState<(typeof filters)[number]>("all");
  const rows = detections.filter((d) => sev === "all" || d.severity === sev);

  return (
    <Card className="overflow-hidden">
      <CardHeader
        title="Detections"
        icon={<ShieldAlert className="size-4" />}
        action={<Segmented options={filters} value={sev} onChange={setSev} />}
      />
      <ul className="divide-y divide-border">
        {rows.map((d) => (
          <li key={d.id} className="grid gap-3 px-4 py-4 sm:grid-cols-[110px_1fr_auto] sm:items-center">
            <div>
              <p className="font-mono text-xs text-brand-light">{d.id}</p>
              <p className="font-mono text-xs text-subtle">{d.time}</p>
            </div>
            <div className="min-w-0">
              <p className="text-sm text-fg">{d.category}</p>
              <p className="mt-0.5 truncate font-mono text-xs text-subtle">
                {d.source} → {d.target} · {d.atlas} · {Math.round(d.confidence * 100)}% confidence
              </p>
            </div>
            <div className="flex items-center gap-2">
              <SeverityBadge severity={d.severity} />
              <StatusBadge status={d.status} />
            </div>
          </li>
        ))}
        {rows.length === 0 && <li className="px-4 py-10 text-center text-sm text-subtle">No detections at this severity.</li>}
      </ul>
    </Card>
  );
}
