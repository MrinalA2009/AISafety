import { useEffect, useRef, useState } from "react";
import type { JSAnimation } from "animejs";
import { countUp, prefersReducedMotion } from "../lib/animations";

/**
 * The returned value starts at the final number, so server-rendered HTML,
 * crawlers, no-JS visitors, and reduced-motion users all see the real figure.
 * After hydration, when the element scrolls into view, it counts up from 0 as
 * a purely decorative effect.
 */
export function useAnimeCounter(to: number, opts: { duration?: number } = {}) {
  const ref = useRef<HTMLElement | null>(null);
  const instanceRef = useRef<JSAnimation | null>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    setValue(to);
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;

    let fallback: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const proxy = { value: 0 };
        setValue(0);
        // Safety net: if the animation is interrupted, never leave a wrong number on screen.
        fallback = setTimeout(() => setValue(to), (opts.duration ?? 1600) + 600);
        instanceRef.current = countUp(proxy, to, {
          duration: opts.duration,
          onUpdate: (v) => setValue(Math.round(v)),
        }) as JSAnimation | null;
      },
      { threshold: 0.5 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      clearTimeout(fallback);
      instanceRef.current?.pause();
      instanceRef.current = null;
      setValue(to);
    };
  }, [to, opts.duration]);

  return { ref, value };
}
