import { cn } from "@/lib/utils";

/** Dashboard card with title + round icon badge (inspired layout). */
export function Panel({
  title,
  icon: Icon,
  action,
  className,
  children,
}: {
  title: string;
  icon?: React.ElementType;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("flex flex-col overflow-hidden glass-card rounded-2xl", className)}>
      <header className="flex items-center justify-between gap-3 px-5 pt-5">
        <h2 className="text-sm font-medium text-fg">{title}</h2>
        <div className="flex items-center gap-2">
          {action}
          {Icon && (
            <span className="grid size-8 place-items-center rounded-full border border-border-strong text-muted">
              <Icon className="size-4" />
            </span>
          )}
        </div>
      </header>
      <div className="flex flex-1 flex-col">{children}</div>
    </section>
  );
}

export function PeriodChip({ children }: { children: React.ReactNode }) {
  return <span className="rounded-md border border-border-strong px-2 py-1 text-xs text-muted">{children}</span>;
}
