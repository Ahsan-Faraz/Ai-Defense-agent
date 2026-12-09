"use client";

import { useEffect, useRef } from "react";
import { geoDistance, geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection } from "geojson";
import { attackArcs } from "@/data/mock";
import { useInView } from "@/hooks/use-in-view";
import { palette, severityColor } from "@/lib/palette";
import { cn } from "@/lib/utils";

type LngLat = [number, number];

const FRAME_MS = 1000 / 60; // cap at 60fps even on 120/144Hz screens
const STEPS = 24; // points per arc
const CHUNKS = 4; // arc drawn as 4 strokes with rising opacity (cheap "trail")

/**
 * Rotating globe with animated attack arcs (canvas + d3-geo).
 * Performance: only animates while on screen and the tab is visible,
 * frame-rate capped, DPR capped, strokes batched per arc.
 */
export function ThreatGlobe({ className, speed = 6 }: { className?: string; /** degrees per second */ speed?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const active = useInView(canvasRef);
  const activeRef = useRef(active);
  const startRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    activeRef.current = active;
    if (active) startRef.current?.();
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let land: FeatureCollection | null = null;
    let raf = 0;
    let running = false;
    let cancelled = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    import("world-atlas/land-110m.json").then((mod) => {
      if (cancelled) return;
      const topo = (mod.default ?? mod) as unknown as Topology<{ land: GeometryCollection }>;
      land = feature(topo, topo.objects.land) as unknown as FeatureCollection;
      if (!running) drawFrame(performance.now()); // paint once even if paused
    });

    const arcs = attackArcs.map((a, i) => {
      const from: LngLat = [a.from[1], a.from[0]];
      const to: LngLat = [a.to[1], a.to[0]];
      return {
        from,
        to,
        color: severityColor[a.severity],
        interp: geoInterpolate(from, to),
        offset: (i * 0.37) % 1,
        lift: 0.08 + geoDistance(from, to) * 0.12,
      };
    });

    const projection = geoOrthographic().clipAngle(90).precision(1);
    const path = geoPath(projection, ctx);

    let size = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      size = canvas.clientWidth;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      projection.translate([size / 2, size / 2]).scale(size / 2 - 4);
      if (!running) drawFrame(performance.now());
    };

    const t0 = performance.now();
    let last = 0;

    function drawFrame(now: number) {
      if (!ctx || size === 0) return;
      const t = (now - t0) / 1000;
      const rotation = -20 + (reduceMotion ? 0 : t * speed);
      projection.rotate([rotation, -18]);
      const center: LngLat = [-rotation, 18];
      const c = size / 2;

      ctx.clearRect(0, 0, size, size);

      // sphere
      ctx.beginPath();
      path({ type: "Sphere" });
      ctx.fillStyle = palette.surface;
      ctx.fill();
      ctx.strokeStyle = palette.borderStrong;
      ctx.lineWidth = 1;
      ctx.stroke();

      // land
      if (land) {
        ctx.beginPath();
        path(land);
        ctx.fillStyle = palette.surface2;
        ctx.fill();
        ctx.strokeStyle = palette.borderStrong;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }

      ctx.lineCap = "round";
      ctx.lineWidth = 1.6;

      for (const a of arcs) {
        const progress = (t * 0.35 + a.offset) % 1.4; // >1 = impact + fade
        const head = Math.min(progress, 1);
        const tail = Math.max(0, head - 0.6);
        const fade = progress > 1 ? Math.max(0, 1.4 - progress) / 0.4 : 1;

        // project points once
        const pts: ([number, number] | null)[] = [];
        for (let s = 0; s <= STEPS; s++) {
          const f = tail + ((head - tail) * s) / STEPS;
          const p = a.interp(f) as LngLat;
          const h = Math.sin(Math.PI * f) * a.lift;
          if (geoDistance(p, center) > Math.PI / 2 + h * 0.9) {
            pts.push(null);
            continue;
          }
          const [x, y] = projection(p)!;
          pts.push([c + (x - c) * (1 + h), c + (y - c) * (1 + h)]);
        }

        ctx.strokeStyle = a.color;
        const per = STEPS / CHUNKS;
        for (let k = 0; k < CHUNKS; k++) {
          ctx.globalAlpha = ((k + 1) / CHUNKS) * fade;
          ctx.beginPath();
          let pen = false;
          for (let s = k * per; s <= (k + 1) * per; s++) {
            const pt = pts[s];
            if (!pt) {
              pen = false;
              continue;
            }
            if (pen) ctx.lineTo(pt[0], pt[1]);
            else ctx.moveTo(pt[0], pt[1]);
            pen = true;
          }
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // impact ring at target
        if (progress >= 1 && geoDistance(a.to, center) < Math.PI / 2) {
          const [x, y] = projection(a.to)!;
          const k = (progress - 1) / 0.4;
          ctx.globalAlpha = 1 - k;
          ctx.beginPath();
          ctx.arc(x, y, 3 + k * 14, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }

    const loop = (now: number) => {
      if (!activeRef.current || cancelled) {
        running = false;
        return;
      }
      if (now - last >= FRAME_MS * 0.8) { // 60Hz: every frame · 120Hz: 60fps · 144Hz: 72fps
        last = now;
        drawFrame(now);
      }
      raf = requestAnimationFrame(loop);
    };

    startRef.current = () => {
      if (running || cancelled) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (activeRef.current) startRef.current();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      startRef.current = null;
    };
  }, [speed]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("aspect-square w-full", className)}
      role="img"
      aria-label="Globe showing live AI attack traffic between regions"
    />
  );
}
