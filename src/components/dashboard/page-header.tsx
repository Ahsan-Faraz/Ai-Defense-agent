import { dashboardNav, settingsNav } from "@/lib/dashboard-nav";

/** Title + description for a dashboard page, read from the nav config. */
export function PageHeader({ href, actions }: { href: string; actions?: React.ReactNode }) {
  const item = [...dashboardNav, settingsNav].find((i) => i.href === href);
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
      <div>
        <h1 className="text-2xl font-medium tracking-tight">{item?.label}</h1>
        <p className="mt-1 text-sm text-muted">{item?.description}</p>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export function StatusChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1 text-xs text-muted">
      <span className="size-1.5 rounded-full bg-ok" />
      {children}
    </span>
  );
}

export function StatTile({ label, value, hint, tone }: { label: string; value: React.ReactNode; hint?: string; tone?: string }) {
  return (
    <div className="glass-card rounded-xl p-5">
      <p className="text-xs text-muted">{label}</p>
      <p className={`mt-2 text-3xl font-medium tracking-tight tabular-nums ${tone ?? ""}`}>{value}</p>
      {hint && <p className="mt-1.5 text-xs text-subtle">{hint}</p>}
    </div>
  );
}
