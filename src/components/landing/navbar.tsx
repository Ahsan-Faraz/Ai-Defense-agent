"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  // Phones: slide the header away while scrolling down, bring it back on scroll up.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY.current;
        if (Math.abs(delta) > 6) {
          setHidden(delta > 0 && y > 120);
          lastY.current = y;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-2 pt-2 transition-transform duration-300 ease-out sm:px-4 sm:pt-4 md:translate-y-0",
        hidden && !open && "max-md:-translate-y-[120%]",
      )}
    >
      <nav className="glass-bar glass-rim mx-auto max-w-7xl rounded-xl border">
        <div className="flex h-12 items-center justify-between pr-1.5 pl-3 sm:h-14 sm:pr-2 sm:pl-4">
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
            <ButtonLink href="/dashboard" className="px-3 py-1.5 sm:px-4 sm:py-2">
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
              <li key={item.href} className="border-t border-white/[0.09]">
                <a href={item.href} onClick={() => setOpen(false)} className="block px-4 py-3.5 text-sm text-muted hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
            <li className="border-t border-white/[0.09]">
              <a href="/dashboard" className="block px-4 py-3.5 text-sm text-muted hover:text-fg">Sign in</a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
