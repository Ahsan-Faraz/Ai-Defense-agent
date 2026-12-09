/**
 * Server-rendered visual primitives for the dashboard (SVG + CSS, no JS).
 * Gauge, SplitNumber, SpikeBars, DotMatrix, MeterBar.
 */
import { cn } from "@/lib/utils";

/* ---------------- Number with dimmed decimals: 77.32% ---------------- */

export function SplitNumber({ value, decimals = 2, suffix = "%", className }: { value: number; decimals?: number; suffix?: string; className?: string }) {
  const [int, dec] = value.toFixed(decimals).split(".");
  return (
    <span className={cn("font-medium tracking-[-0.04em] tabular-nums", className)}>
      <span className="text-fg">{Number(int).toLocaleString("en-US")}</span>
      {dec && <span className="text-subtle">.{dec}</span>}
      {suffix && <span className="ml-0.5 text-[0.42em] font-normal tracking-normal text-muted">{suffix}</span>}
    </span>
  );
}

/* ---------------- Semicircle gauge with tick marks ---------------- */

export function Gauge({
  value,
  color = "var(--color-brand)",
  size = 240,
  stroke = 14,
  label,
  className,
}: {
  value: number; // 0..100
  color?: string;
  size?: number;
  stroke?: number;
  label?: React.ReactNode;
  className?: string;
}) {
  const w = size;
  const r = w / 2 - stroke / 2 - 14; // room for ticks
  const cx = w / 2;
  const cy = w / 2;
  const len = Math.PI * r;
  const offset = len * (1 - value / 100);
  const ticks = 41;
  const endAngle = Math.PI * (1 - value / 100); // radians from +x axis
  const mx = cx + Math.cos(endAngle) * (r + stroke / 2 + 7);
  const my = cy - Math.sin(endAngle) * (r + stroke / 2 + 7);

  return (
    <div className={cn("relative", className)} style={{ width: "100%", maxWidth: w, aspectRatio: `${w} / ${w / 2 + 6}` }}>
      <svg viewBox={`0 0 ${w} ${w / 2 + 6}`} className="absolute inset-0 size-full overflow-visible" aria-hidden>
        {/* ticks */}
        {Array.from({ length: ticks }, (_, i) => {
          const a = Math.PI - (i / (ticks - 1)) * Math.PI;
          const r1 = r + stroke / 2 + 4;
          const r2 = r1 + (i % 5 === 0 ? 7 : 4);
          const on = i / (ticks - 1) <= value / 100;
          return (
            <line
              key={i}
              x1={cx + Math.cos(a) * r1}
              y1={cy - Math.sin(a) * r1}
              x2={cx + Math.cos(a) * r2}
              y2={cy - Math.sin(a) * r2}
              stroke={on ? "var(--color-muted)" : "var(--color-border-strong)"}
              strokeWidth="1"
            />
          );
        })}
        {/* track */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="var(--color-surface-2)"
          strokeWidth={stroke}
        />
        {/* value */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={len}
          strokeDashoffset={offset}
          className="gauge-in"
          style={{ ["--len" as string]: len }}
        />
        {/* end marker */}
        <circle cx={mx} cy={my} r="3.5" fill="var(--color-fg)" className="gauge-dot" />
      </svg>
      {label && <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">{label}</div>}
    </div>
  );
}

/* ---------------- Spike bars (dense thin bars) ---------------- */

export function SpikeBars({
  data,
  highlightFrom,
  height = 120,
  axis,
}: {
  data: number[];
  highlightFrom?: number;
  height?: number;
  axis?: string[];
}) {
  const max = Math.max(...data);
  const floor = Math.min(...data) * 0.75;
  return (
    <div>
      <div className="flex items-end gap-[3px]" style={{ height }}>
        {data.map((v, i) => (
          <div
            key={i}
            className={cn("bar-in w-full rounded-[1px]", highlightFrom !== undefined && i >= highlightFrom ? "bg-brand" : "bg-border-strong")}
            style={{ height: `${((v - floor) / (max - floor)) * 100}%`, animationDelay: `${i * 12}ms` }}
          />
        ))}
      </div>
      {axis && (
        <div className="mt-2 flex justify-between text-xs text-subtle">
          {axis.map((a) => (
            <span key={a}>{a}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- Dot matrix (stacked dots per column) ---------------- */

export interface DotColumn {
  label: string;
  /** counts per layer, bottom → top, in dots */
  layers: number[];
}

export function DotMatrix({ columns, colors, rows = 12 }: { columns: DotColumn[]; colors: string[]; rows?: number }) {
  return (
    <div className="flex w-full justify-between gap-2">
      {columns.map((col, c) => {
        // build bottom→top list of colors
        const filled: string[] = [];
        col.layers.forEach((n, li) => {
          for (let k = 0; k < n; k++) filled.push(colors[li]);
        });
        return (
          <div key={col.label} className="flex flex-1 flex-col items-center gap-2">
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: rows * 3 }, (_, i) => {
                // i counts top→bottom, left→right; convert to bottom-up row index
                const row = rows - 1 - Math.floor(i / 3);
                const idx = row * 3 + (i % 3);
                const color = filled[idx];
                return (
                  <span
                    key={i}
                    className={cn("dot-in size-[5px] rounded-full sm:size-[7px]", !color && "bg-border")}
                    style={color ? { background: color, animationDelay: `${c * 40 + row * 18}ms` } : undefined}
                  />
                );
              })}
            </div>
            <span className="text-xs text-subtle">{col.label}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Meter bar ---------------- */

export function MeterBar({ label, value, hint, color = "var(--color-brand)" }: { label: string; value: number; hint?: string; color?: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-fg">{label}</span>
        <span className="font-mono text-xs text-muted">{value}%</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2">
        <div className="meter-in h-full rounded-full" style={{ width: `${value}%`, background: color }} />
      </div>
      {hint && <p className="mt-1.5 text-xs text-subtle">{hint}</p>}
    </div>
  );
}
