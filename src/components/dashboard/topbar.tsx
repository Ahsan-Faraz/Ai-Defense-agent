"use client";

import { Bell, CalendarDays, Menu, Search } from "lucide-react";
import { useSidebar } from "@/hooks/use-sidebar";

export function Topbar() {
  const { openMobile } = useSidebar();

  return (
    <header className="glass-bar sticky top-0 z-30 flex h-16 items-center gap-3 border-b px-4 sm:px-6">
      <button
        onClick={openMobile}
        className="grid size-9 place-items-center rounded-md border border-border text-muted hover:text-fg lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-[18px]" />
      </button>

      <label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-md border border-white/[0.09] bg-black/25 px-3 text-sm text-subtle sm:max-w-sm">
        <Search className="size-4 shrink-0" />
        <input placeholder="Search alerts, IPs, assets" className="w-full min-w-0 bg-transparent text-fg outline-none placeholder:text-subtle" />
      </label>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <button className="hidden h-9 items-center gap-2 rounded-md border border-border px-3 text-xs text-muted hover:text-fg md:flex">
          <CalendarDays className="size-3.5" /> Lab run · 10 Dec 2026
        </button>
        <button className="relative grid size-9 place-items-center rounded-md border border-border text-muted hover:text-fg" aria-label="Notifications">
          <Bell className="size-4" />
          <span className="absolute top-2 right-2 size-1.5 rounded-full bg-critical" />
        </button>
        <div className="grid size-9 shrink-0 place-items-center rounded-full border border-border-strong bg-surface-2 text-xs font-medium text-silver" aria-label="Account">
          AC
        </div>
      </div>
    </header>
  );
}
