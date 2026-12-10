"use client";

import { PageTitle, Legend, Widget } from "@/components/alpha/ui";
import { assets, declaredLinks, ruleInfo, undeclaredLinks, zones, type Asset, type Attacker, type Link, type Zone } from "@/data/alpha";
import { ago, useAlpha } from "@/hooks/use-alpha";
import { cn } from "@/lib/utils";

const critColor: Record<Asset["criticality"], string> = {
  low: "#6b7079",
  medium: "#c5c8cd",
  high: "#b4c3fb",
  critical: "#5b7cfa",
};

export function NetworkView() {
  const s = useAlpha();
  const external = s.blocks.filter((b) => !assets.some((a) => a.ip === b.ip)).map((b) => b.ip);

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <PageTitle title="Network" description="The lab topology, what is allowed to talk, what actually talked, and who is attacking." />

      <Widget
        title="Network map"
        hint="Four zones joined by one router. Solid lines are declared connections; red dashed lines were seen but never declared."
        bodyClassName="pt-3"
      >
        <div className="hidden md:block">
          <MapSvg orientation="h" blocked={external} />
        </div>
        <div className="md:hidden">
          <MapSvg orientation="v" blocked={external} />
        </div>
        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/[0.07] pt-4">
          <Legend
            className="grid-flow-col"
            items={(Object.keys(critColor) as Asset["criticality"][]).map((k) => ({ label: k[0].toUpperCase() + k.slice(1), color: critColor[k] }))}
          />
          <span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
            <span className="flex items-center gap-2 whitespace-nowrap">
              <svg width="22" height="4" aria-hidden><line x1="0" y1="2" x2="22" y2="2" stroke="#7d828a" strokeWidth="1.5" /></svg>Declared
            </span>
            <span className="flex items-center gap-2 whitespace-nowrap">
              <svg width="22" height="4" aria-hidden><line x1="0" y1="2" x2="22" y2="2" stroke="#e05252" strokeWidth="1.5" strokeDasharray="4 3" /></svg>Undeclared (REL-001)
            </span>
            <span className="flex items-center gap-2 whitespace-nowrap">
              <span className="size-2.5 rounded-sm border border-critical" />Blocked IP
            </span>
          </span>
        </div>
      </Widget>

      <AttackersTable attackers={s.attackers} now={s.now} />
    </div>
  );
}

/* ---------------- Map ---------------- */

type Node = { id: string; sub: string; zone: Zone; color: string; blocked?: boolean; x: number; y: number };

function MapSvg({ orientation, blocked }: { orientation: "h" | "v"; blocked: string[] }) {
  const h = orientation === "h";
  const W = h ? 1000 : 420;
  const nodeW = h ? 176 : 94;
  const nodeH = h ? 46 : 46;

  // nodes per zone
  const perZone = zones.map((z) => {
    const list: Omit<Node, "x" | "y">[] = assets
      .filter((a) => a.zone === z.id)
      .map((a) => ({ id: a.id, sub: a.ip, zone: a.zone, color: critColor[a.criticality] }));
    if (z.id === "internet") blocked.slice(0, h ? 3 : 2).forEach((ip) => list.push({ id: ip, sub: "outsider", zone: "internet", color: "#e05252", blocked: true }));
    return list;
  });

  const colW = 232;
  const rowH = 138;
  const nodes: Node[] = [];
  perZone.forEach((list, zi) => {
    list.forEach((n, i) => {
      if (h) {
        nodes.push({ ...n, x: 15 + zi * (colW + 14) + colW / 2, y: 92 + i * 60 });
      } else {
        const total = list.length * nodeW + (list.length - 1) * 8;
        nodes.push({ ...n, x: (W - total) / 2 + nodeW / 2 + i * (nodeW + 8), y: 14 + zi * rowH + 78 });
      }
    });
  });
  const H = h ? 470 : 14 + zones.length * rowH;
  const byId = (id: string) => nodes.find((n) => n.id === id);

  const path = (l: Link) => {
    const a = byId(l[0]);
    const b = byId(l[1]);
    if (!a || !b) return "";
    const same = a.zone === b.zone;
    if (h) {
      if (same) {
        const sx = a.x - nodeW / 2, ex = b.x - nodeW / 2;
        return `M ${sx} ${a.y} C ${sx - 46} ${a.y}, ${ex - 46} ${b.y}, ${ex} ${b.y}`;
      }
      const sx = a.x + nodeW / 2, ex = b.x - nodeW / 2, d = (ex - sx) / 2;
      return `M ${sx} ${a.y} C ${sx + d} ${a.y}, ${ex - d} ${b.y}, ${ex} ${b.y}`;
    }
    if (same) {
      const sy = a.y - nodeH / 2, ey = b.y - nodeH / 2;
      return `M ${a.x} ${sy} C ${a.x} ${sy - 30}, ${b.x} ${ey - 30}, ${b.x} ${ey}`;
    }
    const sy = a.y + nodeH / 2, ey = b.y - nodeH / 2, d = (ey - sy) / 2;
    return `M ${a.x} ${sy} C ${a.x} ${sy + d}, ${b.x} ${ey - d}, ${b.x} ${ey}`;
  };

  const routerX = W / 2, routerY = H - 34;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Network map of the lab">
      {/* zone frames */}
      {zones.map((z, zi) => {
        const x = h ? 15 + zi * (colW + 14) : 6;
        const y = h ? 14 : 14 + zi * rowH;
        const w = h ? colW : W - 12;
        const hh = h ? 330 : rowH - 14;
        return (
          <g key={z.id}>
            <rect x={x} y={y} width={w} height={hh} rx="14" fill="rgb(255 255 255 / 0.015)" stroke="rgb(255 255 255 / 0.08)" />
            <text x={x + 16} y={y + 26} fill="#ededee" fontSize="13" fontWeight="500">{z.label}</text>
            <text x={x + w - 16} y={y + 26} textAnchor="end" fontSize="11" fill={z.watched ? "#b4c3fb" : "#94989f"}>
              {z.watched ? "● Sensor watching" : "○ Not watched"}
            </text>
            {h && (
              <path
                d={`M ${x + w / 2} ${y + hh} C ${x + w / 2} ${routerY - 20}, ${routerX} ${y + hh + 20}, ${routerX} ${routerY - 16}`}
                fill="none"
                stroke={z.watched ? "#5b7cfa" : "#3c4047"}
                strokeWidth={z.watched ? 2 : 1.5}
                strokeDasharray={z.watched ? undefined : "3 5"}
              />
            )}
          </g>
        );
      })}

      {h && (
        <g>
          <rect x={routerX - 64} y={routerY - 16} width="128" height="34" rx="8" fill="#1a1c20" stroke="#3c4047" />
          <text x={routerX} y={routerY + 5} textAnchor="middle" fontSize="12" fill="#ededee">Router</text>
        </g>
      )}

      {/* links */}
      {declaredLinks.map((l) => (
        <path key={l.join()} d={path(l)} fill="none" stroke="#7d828a" strokeOpacity="0.7" strokeWidth="1.4" />
      ))}
      {undeclaredLinks.map((l) => (
        <path key={l.join()} d={path(l)} fill="none" stroke="#e05252" strokeWidth="1.8" strokeDasharray="6 4" className="animate-dash" />
      ))}
      {blocked.slice(0, h ? 3 : 2).map((ip) => {
        const n = byId(ip);
        const proxy = byId("edge-proxy");
        if (!n || !proxy) return null;
        return <path key={ip} d={path([ip, "edge-proxy", "tcp", 8080])} fill="none" stroke="#e05252" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="2 4" />;
      })}

      {/* nodes */}
      {nodes.map((n) => (
        <g key={n.id} transform={`translate(${n.x - nodeW / 2} ${n.y - nodeH / 2})`}>
          <rect width={nodeW} height={nodeH} rx="9" fill={n.blocked ? "#1d1416" : "#17181c"} stroke={n.blocked ? "#e05252" : "rgb(255 255 255 / 0.14)"} />
          <rect x="0" y="9" width="3" height={nodeH - 18} rx="1.5" fill={n.color} />
          <text x="12" y={h ? 19 : 19} fontSize={h ? 12.5 : 11} fill="#ededee" fontFamily="var(--font-geist-mono)">
            {h ? n.id : n.id.length > 12 ? `${n.id.slice(0, 11)}…` : n.id}
          </text>
          <text x="12" y={h ? 35 : 34} fontSize={h ? 11 : 10} fill={n.blocked ? "#e05252" : "#94989f"} fontFamily="var(--font-geist-mono)">
            {n.blocked ? "blocked" : n.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ---------------- Attackers ---------------- */

const statusStyle: Record<Attacker["status"], string> = {
  blocked: "border-critical/40 bg-critical/10 text-critical",
  pending: "border-high/40 bg-high/10 text-high",
  watching: "border-white/[0.14] bg-white/[0.04] text-muted",
};

function AttackersTable({ attackers, now }: { attackers: Attacker[]; now: number | null }) {
  return (
    <Widget title="Known attackers" hint="Each repeat block doubles the block length" bodyClassName="p-0 pt-3">
      <table className="w-full table-fixed text-sm">
        <thead className="border-y border-white/[0.08] text-left text-xs text-muted">
          <tr>
            <th className="px-5 py-3 font-normal">Source</th>
            <th className="w-[104px] py-3 font-normal">Status</th>
            <th className="hidden py-3 font-normal md:table-cell">Detected by</th>
            <th className="hidden w-[96px] py-3 font-normal sm:table-cell">Incidents</th>
            <th className="hidden w-[130px] py-3 font-normal lg:table-cell">Next block</th>
            <th className="hidden w-[150px] py-3 font-normal sm:table-cell">Last 2 hours</th>
            <th className="hidden w-[96px] py-3 pr-5 font-normal xl:table-cell">Last seen</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06]">
          {attackers.map((a) => (
            <tr key={a.ip}>
              <td className="px-5 py-3">
                <p className="truncate font-mono text-sm text-fg">{a.ip}</p>
                <p className="truncate text-xs text-subtle">{a.asset_id ? `Declared asset · ${a.asset_id}` : "Outsider"}</p>
              </td>
              <td className="py-3">
                <span className={cn("inline-flex rounded-full border px-2 py-0.5 text-xs capitalize", statusStyle[a.status])}>{a.status}</span>
              </td>
              <td className="hidden py-3 md:table-cell">
                <p className="truncate text-sm text-muted">{a.rule_ids.map((r) => ruleInfo[r].short).join(", ")}</p>
              </td>
              <td className="hidden py-3 text-fg tabular-nums sm:table-cell">{a.incidents.length}</td>
              <td className="hidden py-3 text-xs text-muted lg:table-cell">
                {a.block_count === 0 ? "15 min" : `${15 * 2 ** a.block_count} min`}
                {a.block_count > 0 && <span className="ml-1 text-subtle">(×{a.block_count} before)</span>}
              </td>
              <td className="hidden py-3 sm:table-cell">
                <Sparkline data={a.activity} hot={a.status === "blocked"} />
              </td>
              <td className="hidden py-3 pr-5 text-xs text-subtle xl:table-cell">{ago(a.last_seen, now)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Widget>
  );
}

function Sparkline({ data, hot }: { data: number[]; hot: boolean }) {
  const w = 120, hgt = 26;
  const max = Math.max(1, ...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${hgt - 2 - (v / max) * (hgt - 4)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${hgt}`} className="h-[26px] w-[120px]" aria-hidden>
      <polyline points={pts} fill="none" stroke={hot ? "#e05252" : "#7d828a"} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

