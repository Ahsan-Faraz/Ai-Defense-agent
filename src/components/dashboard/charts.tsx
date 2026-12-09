"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  attacksByHour,
  detectionsByCategory,
  mitreTactics,
  overview,
  piiEntities,
  throughputSeries,
  trafficSeries,
} from "@/data/mock";
import { palette } from "@/lib/palette";
import { compactNumber } from "@/lib/utils";

const axis = { stroke: palette.subtle, fontSize: 11, tickLine: false, axisLine: false } as const;
const grid = { stroke: palette.border, strokeDasharray: "3 3" } as const;
const tooltipStyle = {
  contentStyle: {
    background: "rgb(19 20 23 / 0.72)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    border: "1px solid rgb(255 255 255 / 0.08)",
    boxShadow: "inset 0 1px 0 rgb(255 255 255 / 0.07), 0 8px 24px rgb(0 0 0 / 0.4)",
    borderRadius: 8,
    fontSize: 12,
    color: palette.fg,
  },
  itemStyle: { color: palette.fg },
  labelStyle: { color: palette.muted },
  cursor: { fill: "rgb(255 255 255 / 0.03)" },
} as const;

/* ---------------- Overview rings ---------------- */

export function AssetsPie() {
  return (
    <div className="flex items-center gap-4">
      <div className="h-40 w-40">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={overview.protectedAssets.breakdown}
              dataKey="value"
              innerRadius={0}
              outerRadius={70}
              stroke={palette.surface}
              strokeWidth={2}
            >
              {overview.protectedAssets.breakdown.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip {...tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="space-y-1.5 text-xs">
        {overview.protectedAssets.breakdown.map((d) => (
          <li key={d.name} className="flex items-center gap-2 text-muted">
            <span className="size-2 rounded-sm" style={{ background: d.color }} />
            <span className="w-7 font-mono text-fg">{d.value}</span>
            {d.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Donut gauge with a centered label. `segments` must sum to the visual whole. */
export function RingGauge({
  segments,
  label,
  sublabel,
}: {
  segments: { name: string; value: number; color: string }[];
  label: React.ReactNode;
  sublabel: string;
}) {
  return (
    <div className="relative h-40 w-40">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={segments}
            dataKey="value"
            innerRadius={58}
            outerRadius={72}
            startAngle={90}
            endAngle={-270}
            stroke="none"
            paddingAngle={1}
          >
            {segments.map((s) => (
              <Cell key={s.name} fill={s.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
        <span className="text-xl font-semibold">{label}</span>
        <span className="text-xs text-muted">{sublabel}</span>
      </div>
    </div>
  );
}

/* ---------------- Bars ---------------- */

function HorizontalBars({ data, color }: { data: { name: string; value: number }[]; color: string }) {
  return (
    <ResponsiveContainer width="100%" height={data.length * 38 + 24}>
      <BarChart data={data} layout="vertical" margin={{ left: 0, right: 24, top: 4, bottom: 0 }}>
        <CartesianGrid {...grid} horizontal={false} />
        <XAxis type="number" {...axis} />
        <YAxis type="category" dataKey="name" width={160} {...axis} tick={{ fill: palette.muted, fontSize: 11 }} />
        <Tooltip {...tooltipStyle} />
        <Bar dataKey="value" fill={color} radius={[0, 3, 3, 0]} barSize={14}>
          <LabelList dataKey="value" position="right" fill={palette.muted} fontSize={11} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function MitreBars() {
  return <HorizontalBars data={mitreTactics} color={palette.brand} />;
}

export function PiiBars() {
  return <HorizontalBars data={piiEntities} color={palette.silver} />;
}

/* ---------------- Category donut ---------------- */

export function CategoryDonut() {
  const total = detectionsByCategory.reduce((s, d) => s + d.value, 0);
  return (
    <div className="flex flex-wrap items-center gap-6">
      <RingGauge segments={detectionsByCategory} label={total} sublabel="Total detections" />
      <ul className="space-y-2 text-xs">
        {detectionsByCategory.map((d) => (
          <li key={d.name} className="flex items-center gap-2 text-muted">
            <span className="size-2 rounded-full" style={{ background: d.color }} />
            {d.name}
            <span className="ml-auto pl-4 font-mono text-fg">{d.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Area charts ---------------- */

export function TrafficArea() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={trafficSeries} margin={{ left: -10, right: 8, top: 10, bottom: 0 }}>
        <CartesianGrid {...grid} vertical={false} />
        <XAxis dataKey="day" {...axis} />
        <YAxis {...axis} tickFormatter={compactNumber} />
        <Tooltip {...tooltipStyle} />
        <Area type="monotone" dataKey="requests" name="Requests" stroke={palette.silver} fill={palette.silver} fillOpacity={0.06} strokeWidth={1.5} />
        <Area type="monotone" dataKey="attacks" name="Attacks" stroke={palette.brand} fill={palette.brand} fillOpacity={0.12} strokeWidth={1.5} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function AttacksByHour() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={attacksByHour} margin={{ left: -20, right: 8, top: 10, bottom: 0 }}>
        <CartesianGrid {...grid} vertical={false} />
        <XAxis dataKey="hour" {...axis} interval={3} />
        <YAxis {...axis} />
        <Tooltip {...tooltipStyle} />
        <Area type="step" dataKey="attacks" name="Attacks" stroke={palette.brand} fill={palette.brand} fillOpacity={0.12} strokeWidth={1.5} />
        <Area type="step" dataKey="mitigated" name="Auto-mitigated" stroke={palette.silver} fill="none" strokeDasharray="4 4" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

/* ---------------- Shared simple charts for sub-pages ---------------- */

/** Flat CSS bar list — label, bar, value. Good for percentages and rankings. */
export function BarList({
  data,
  suffix = "",
  color = palette.brand,
}: {
  data: { name: string; value: number }[];
  suffix?: string;
  color?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <ul className="space-y-3">
      {data.map((d) => (
        <li key={d.name}>
          <div className="flex justify-between text-xs">
            <span className="text-muted">{d.name}</span>
            <span className="font-mono text-fg">
              {d.value}
              {suffix}
            </span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-border">
            <div className="h-full rounded-full" style={{ width: `${(d.value / max) * 100}%`, background: color }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function StackedBars({
  data,
  keys,
}: {
  data: Record<string, string | number>[];
  keys: { key: string; label: string; color: string }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ left: -10, right: 8, top: 10, bottom: 0 }}>
        <CartesianGrid {...grid} vertical={false} />
        <XAxis dataKey="day" {...axis} />
        <YAxis {...axis} tickFormatter={compactNumber} />
        <Tooltip {...tooltipStyle} />
        {keys.map((k, i) => (
          <Bar
            key={k.key}
            dataKey={k.key}
            name={k.label}
            stackId="a"
            fill={k.color}
            barSize={28}
            radius={i === keys.length - 1 ? [3, 3, 0, 0] : 0}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

/* ---------------- Overview: smooth throughput curves ---------------- */

export function ThroughputChart() {
  return (
    <ResponsiveContainer width="100%" height={230}>
      <LineChart data={throughputSeries} margin={{ left: -18, right: 8, top: 10, bottom: 0 }}>
        <CartesianGrid {...grid} vertical={false} />
        <XAxis dataKey="m" {...axis} />
        <YAxis {...axis} tickFormatter={(v) => `${v}k`} label={{ value: "requests / month", angle: -90, position: "insideLeft", offset: 24, fill: palette.subtle, fontSize: 11 }} />
        <Tooltip {...tooltipStyle} cursor={{ stroke: palette.borderStrong }} />
        <Line type="basis" dataKey="allowed" name="Allowed" stroke={palette.graphite} strokeWidth={1.5} dot={false} />
        <Line type="basis" dataKey="flagged" name="Flagged" stroke={palette.slate} strokeWidth={1.5} dot={false} />
        <Line type="basis" dataKey="blocked" name="Blocked" stroke={palette.brand} strokeWidth={2.5} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
