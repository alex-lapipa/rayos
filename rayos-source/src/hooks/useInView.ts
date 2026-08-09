import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Reveal-on-scroll trigger. Uses `threshold: 0` with a small
 * negative bottom rootMargin rather than a percentage threshold —
 * a percentage-based threshold (e.g. 0.18) silently never fires
 * for sections taller than ~5x the viewport, because the visible
 * fraction of a very tall element never crosses that ratio. That
 * bug shipped once already in an earlier draft of this page and
 * left the whole photo sequence permanently invisible; don't
 * reintroduce it.
 */
export function useInView<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setInView(true);
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reduced]);

  return { ref, inView } as const;
}
