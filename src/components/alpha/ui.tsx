/**
 * Small display primitives for the Alpha Shield dashboard.
 * Side A (sensor) speaks in warm severity colours; Side B (AI) in cool verdict colours.
 */
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { assessmentInfo, ruleInfo, severityInfo, type Assessment, type RuleId, type Severity } from "@/data/alpha";
import { cn } from "@/lib/utils";

/* ---------------- Card ---------------- */

export function Widget({
  title,
  hint,
  action,
  className,
  bodyClassName,
  children,
}: {
  title: string;
  hint?: string;
  action?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("glass-card flex min-w-0 flex-col rounded-2xl", className)}>
      <header className="flex items-start justify-between gap-3 px-5 pt-4">
        <div className="min-w-0">
          <h2 className="text-[0.9375rem] font-medium text-fg">{title}</h2>
          {hint && <p className="mt-0.5 text-xs text-subtle">{hint}</p>}
        </div>
        {action}
      </header>
      <div className={cn("flex flex-1 flex-col p-5", bodyClassName)}>{children}</div>
    </section>
  );
}

export function WidgetLink({ href, children = "View all" }: { href: string; children?: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs text-muted hover:bg-white/[0.05] hover:text-fg">
      {children}
      <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

/* ---------------- Big number tile (KPI strip) ---------------- */

export function BigStat({
  label,
  hint,
  value,
  tone,
  href,
}: {
  label: string;
  hint?: string;
  value: React.ReactNode;
  tone?: "warn" | "ok" | "bad";
  href?: string;
}) {
  const body = (
    <>
      <p className="text-sm font-medium text-fg">{label}</p>
      {hint && <p className="mt-0.5 text-xs text-subtle">{hint}</p>}
      <p
        className={cn(
          "mt-auto pt-5 text-5xl leading-none font-extralight tracking-[-0.04em] tabular-nums sm:text-[3.5rem]",
          tone === "warn" && "text-high",
          tone === "ok" && "text-ok",
          tone === "bad" && "text-critical",
        )}
      >
        {value}
      </p>
    </>
  );
  const cls = "glass-card flex min-h-[148px] min-w-0 flex-col rounded-2xl p-5";
  return href ? (
    <Link href={href} className={cn(cls, "transition-colors hover:border-white/20")}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/* ---------------- Tags ---------------- */

/** Side A verdict. Hexagon, like a warning sign. */
export function SeverityTag({ severity, compact }: { severity: Severity; compact?: boolean }) {
  const s = severityInfo[severity];
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap" style={{ color: s.color }}>
      <Hex color={s.color} />
      {!compact && s.label}
    </span>
  );
}

export function Hex({ color, size = 12 }: { color: string; size?: number }) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} aria-hidden className="shrink-0">
      <path d="M6 .6 10.7 3.3v5.4L6 11.4 1.3 8.7V3.3Z" fill={color} />
    </svg>
  );
}

/** Side B verdict. Outlined chip with the AI mark. */
export function VerdictTag({ assessment }: { assessment: Assessment | null | undefined }) {
  if (!assessment)
    return <span className="inline-flex items-center gap-1 text-xs whitespace-nowrap text-subtle">Not investigated</span>;
  const a = assessmentInfo[assessment];
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs whitespace-nowrap"
      style={{ color: a.color, borderColor: `${a.color}55` }}
    >
      <Sparkles className="size-3" />
      {a.label}
    </span>
  );
}

export function RuleTag({ rule, full }: { rule: RuleId; full?: boolean }) {
  const r = ruleInfo[rule];
  return (
    <span className="inline-flex min-w-0 items-center gap-2">
      <span className="shrink-0 rounded border border-white/[0.12] bg-white/[0.03] px-1.5 py-px font-mono text-[11px] text-muted">{rule}</span>
      <span className="truncate text-sm text-fg">{full ? r.name : r.short}</span>
    </span>
  );
}

export function SideLabel({ side }: { side: "A" | "B" }) {
  return side === "A" ? (
    <span className="rounded bg-white/[0.06] px-1.5 py-px text-[11px] font-medium tracking-wide text-silver uppercase">Side A · Sensor</span>
  ) : (
    <span className="rounded bg-brand/15 px-1.5 py-px text-[11px] font-medium tracking-wide text-brand-light uppercase">Side B · AI</span>
  );
}

/* ---------------- Donut ---------------- */

export function Donut({
  data,
  center,
  caption,
  size = 200,
  stroke = 22,
}: {
  data: { label: string; value: number; color: string }[];
  center: React.ReactNode;
  caption?: string;
  size?: number;
  stroke?: number;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const gap = data.filter((d) => d.value > 0).length > 1 ? 3 : 0;
  const segs = data.map((d, i) => ({
    ...d,
    len: (d.value / total) * c,
    start: data.slice(0, i).reduce((t, x) => t + (x.value / total) * c, 0),
  }));
  return (
    <div className="relative mx-auto w-full" style={{ maxWidth: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="block w-full -rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-surface-2)" strokeWidth={stroke} />
        {segs.map((d) => (
            <circle
              key={d.label}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth={stroke}
              strokeDasharray={`${Math.max(0, d.len - gap)} ${c}`}
              strokeDashoffset={-d.start}
              className="dot-in"
            />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-extralight tracking-[-0.03em] tabular-nums">{center}</span>
        {caption && <span className="mt-0.5 text-xs text-subtle">{caption}</span>}
      </div>
    </div>
  );
}

export function Legend({ items, className }: { items: { label: string; value?: number | string; color: string }[]; className?: string }) {
  return (
    <ul className={cn("grid gap-x-4 gap-y-2 text-xs", className)}>
      {items.map((i) => (
        <li key={i.label} className="flex min-w-0 items-center gap-2">
          <span className="size-2 shrink-0 rounded-full" style={{ background: i.color }} />
          <span className="truncate text-muted">{i.label}</span>
          {i.value !== undefined && <span className="ml-auto font-medium text-fg tabular-nums">{i.value}</span>}
        </li>
      ))}
    </ul>
  );
}

/* ---------------- Page header ---------------- */

export function PageTitle({ title, description, children }: { title: string; description: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-medium tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}
