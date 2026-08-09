/**
 * The eclipse is never illustrated. This is the one place it's felt:
 * a colour field with a literal circular absence cut through it
 * (the CSS mask in index.css's `.aperture-hole`), and underneath, a
 * seeded field of drifting motes rather than a photograph of
 * anything. Deterministic (mulberry32) so it renders identically on
 * every load; the drift itself is disabled outright under
 * prefers-reduced-motion rather than merely sped down.
 */
import { useEffect, useRef } from "react";
import { mulberry32 } from "@/lib/prng";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const MOTE_COUNT = 90;

interface Mote {
  x: number;
  y: number;
  r: number;
  speed: number;
  opacity: number;
}

function buildMotes(seed: number): Mote[] {
  const rand = mulberry32(seed);
  return Array.from({ length: MOTE_COUNT }, () => ({
    x: rand(),
    y: rand(),
    r: 0.4 + rand() * 1.6,
    speed: 0.02 + rand() * 0.05,
    opacity: 0.15 + rand() * 0.45,
  }));
}

export function Aperture() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    // Seeded on the event's day/month (12.08) — deterministic, not
    // meaningful, just a fixed number so the field never reshuffles.
    const motes = buildMotes(1208);

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.scale(dpr, dpr);
    }

    function draw(t: number) {
      ctx!.clearRect(0, 0, w, h);
      ctx!.fillStyle = "#eae2d3";
      for (const m of motes) {
        const drift = reduced ? 0 : Math.sin(t * m.speed + m.x * 10) * 6;
        ctx!.globalAlpha = m.opacity;
        ctx!.beginPath();
        ctx!.arc(m.x * w, m.y * h + drift, m.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;
      if (!reduced) raf = requestAnimationFrame(draw);
    }

    resize();
    draw(0);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-denim sm:aspect-[16/9]">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div
        className="aperture-hole absolute inset-0 bg-ink"
        style={{
          ["--ax" as string]: "50%",
          ["--ay" as string]: "42%",
          ["--ar" as string]: "clamp(70px, 14vw, 190px)",
        }}
      />
    </div>
  );
}
