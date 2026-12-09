"use client";

import { cn } from "@/lib/utils";

/** Small segmented control used for table filters. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex rounded-md border border-white/[0.09] bg-black/25 p-0.5 text-xs">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={cn(
            "rounded px-3 py-1.5 capitalize transition-colors",
            value === o ? "bg-surface-2 text-fg" : "text-subtle hover:text-fg",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
