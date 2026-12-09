"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav className="glass-bar glass-rim mx-auto max-w-7xl rounded-xl border">
        <div className="flex h-14 items-center justify-between pr-2 pl-4">
          <Logo />
          <ul className="hidden items-center gap-8 text-sm text-muted md:flex">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            <ButtonLink href="/dashboard" variant="ghost" className="hidden sm:inline-flex">
              Sign in
            </ButtonLink>
            <ButtonLink href="/dashboard" className="px-3 py-2 sm:px-4">
              Book a demo <ArrowUpRight className="size-4" />
            </ButtonLink>
            <button
              onClick={() => setOpen((o) => !o)}
              className="ml-1 grid size-10 place-items-center rounded-lg text-muted hover:text-fg md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        <div className={cn("grid transition-[grid-template-rows] duration-300 md:hidden", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <ul className="overflow-hidden">
            {siteConfig.nav.map((item) => (
              <li key={item.href} className="border-t border-white/[0.06]">
                <a href={item.href} onClick={() => setOpen(false)} className="block px-4 py-3.5 text-sm text-muted hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
            <li className="border-t border-white/[0.06]">
              <a href="/dashboard" className="block px-4 py-3.5 text-sm text-muted hover:text-fg">Sign in</a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
