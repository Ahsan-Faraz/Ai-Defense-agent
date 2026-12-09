import { ShieldAlert } from "lucide-react";
import { Panel } from "@/components/dashboard/panel";
import { SeverityBadge, StatusBadge } from "@/components/ui/badge";
import { detections } from "@/data/mock";

/** Fits its card at every width — columns collapse instead of scrolling. */
export function DetectionsTable({ limit = detections.length, className }: { limit?: number; className?: string }) {
  return (
    <Panel title="Recent detections" icon={ShieldAlert} className={className} action={<a href="/dashboard/runtime" className="text-xs text-muted hover:text-fg">View all</a>}>
      <table className="mt-3 w-full table-fixed text-left text-sm">
        <thead className="text-xs tracking-wider text-subtle uppercase">
          <tr className="border-y border-border">
            <th className="w-[38%] px-5 py-2.5 font-medium">Threat</th>
            <th className="hidden w-[22%] px-3 py-2.5 font-medium 2xl:table-cell">Target</th>
            <th className="w-[18%] px-3 py-2.5 font-medium">Severity</th>
            <th className="hidden w-[14%] px-3 py-2.5 font-medium sm:table-cell">Confidence</th>
            <th className="w-[18%] px-3 py-2.5 pr-5 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {detections.slice(0, limit).map((d) => (
            <tr key={d.id} className="transition-colors hover:bg-surface-2/50">
              <td className="px-5 py-3">
                <p className="truncate text-fg">{d.category}</p>
                <p className="truncate font-mono text-xs text-subtle">
                  {d.time} · {d.source}
                </p>
              </td>
              <td className="hidden truncate px-3 py-3 font-mono text-xs text-muted 2xl:table-cell">{d.target}</td>
              <td className="px-3 py-3"><SeverityBadge severity={d.severity} /></td>
              <td className="hidden px-3 py-3 font-mono text-xs text-muted sm:table-cell">{Math.round(d.confidence * 100)}%</td>
              <td className="px-3 py-3 pr-5"><StatusBadge status={d.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}
