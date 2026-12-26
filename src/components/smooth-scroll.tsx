"use client";

import { useEffect } from "react";

/**
 * Eases mouse-wheel scrolling. The page still scrolls natively underneath, so
 * the keyboard, anchors, find-in-page and focus behave as normal. Touch
 * screens and people who ask for less motion never download it.
 */
export function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let stop = () => {};
    let disposed = false;
    let timer: ReturnType<typeof setTimeout>;

    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (disposed || !query.matches) return;
      const lenis = new Lenis({
        autoRaf: true,
        lerp: 0.14,
        // Leave nested scrollers (code, tables, dialogs) alone
        allowNestedScroll: true,
      });
      stop = () => {
        lenis.destroy();
        stop = () => {};
      };
    };

    const sync = () => {
      stop();
      clearTimeout(timer);
      if (query.matches) timer = setTimeout(start, 1500);
    };
    sync();
    query.addEventListener("change", sync);
    return () => {
      disposed = true;
      clearTimeout(timer);
      query.removeEventListener("change", sync);
      stop();
    };
  }, []);
  return null;
}
