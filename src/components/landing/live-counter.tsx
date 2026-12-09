"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/use-in-view";

const fmt = new Intl.NumberFormat("en-US");

/** Ticking "attacks blocked today" counter. Writes to the DOM directly (no re-renders) and pauses off screen. */
export function LiveCounter({ start }: { start: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const value = useRef(start);
  const active = useInView(ref);

  useEffect(() => {
    if (!active) return;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      value.current += 1;
      if (ref.current) ref.current.textContent = fmt.format(value.current);
      t = setTimeout(tick, 1200 + Math.random() * 1800);
    };
    t = setTimeout(tick, 1500);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <span ref={ref} className="tabular-nums">
      {fmt.format(start)}
    </span>
  );
}
