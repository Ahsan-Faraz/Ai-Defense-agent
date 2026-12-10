"use client";

import { Bell, CalendarDays, Menu, Search } from "lucide-react";
import { useSidebar } from "@/hooks/use-sidebar";

export function Topbar() {
  const { openMobile } = useSidebar();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 bg-[#111215]/85 px-4 backdrop-blur-md sm:h-[72px] sm:px-6">
      <button
        onClick={openMobile}
        className="clay-raised grid size-10 place-items-center rounded-2xl text-muted hover:text-fg lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-[18px]" />
      </button>

      <label className="clay-well flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full px-4 text-sm text-subtle sm:max-w-sm">
        <Search className="size-4 shrink-0" />
        <input placeholder="Search alerts, IPs, assets" className="w-full min-w-0 bg-transparent text-fg outline-none placeholder:text-subtle" />
      </label>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <button className="clay-raised hidden h-10 items-center gap-2 rounded-full px-4 text-xs text-muted hover:text-fg md:flex">
          <CalendarDays className="size-3.5" /> Lab run · 10 Dec 2026
        </button>
        <button className="clay-raised relative grid size-10 place-items-center rounded-full text-muted hover:text-fg" aria-label="Notifications">
          <Bell className="size-4" />
          <span className="absolute top-2.5 right-2.5 size-1.5 rounded-full bg-critical" />
        </button>
        <div className="clay-pebble grid size-10 shrink-0 place-items-center rounded-full text-xs font-medium" aria-label="Account">
          AC
        </div>
      </div>
    </header>
  );
}
