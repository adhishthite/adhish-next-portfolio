"use client";

import { type ReactNode, useEffect, useRef } from "react";

/** The share of the scroll that moves the track. Same as in experience.css. */
const REST = 0.04;
const MOVING = 0.93;

/**
 * The pinned section that turns vertical scroll into sideways movement. CSS
 * does the work (experience.css). This covers two gaps:
 *
 * 1. Browsers without scroll timelines, where it sets the same progress.
 * 2. Focus, find-in-page and anchors. The browser reveals a role that is out
 *    of view by scrolling the pinned box, so that offset goes to the page.
 */
export function Track({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;
    const stop = new AbortController();
    const { signal } = stop;

    pin.addEventListener(
      "scroll",
      () => {
        const offset = pin.scrollLeft;
        if (offset === 0) return;
        pin.scrollLeft = 0;
        const travel = pin.scrollWidth - pin.clientWidth;
        const room = section.offsetHeight - innerHeight;
        const top = (offset / travel) * room * MOVING;
        window.scrollBy({ top, behavior: "instant" });
      },
      { signal },
    );

    if (document.documentElement.dataset.axis === "js") {
      let top = 0;
      let travel = 1;
      let frame = 0;
      const draw = () => {
        frame = 0;
        const moved = ((scrollY - top) / travel - REST) / MOVING;
        const progress = Math.min(1, Math.max(0, moved));
        section.style.setProperty("--progress", String(progress));
      };
      const measure = () => {
        top = section.getBoundingClientRect().top + scrollY;
        travel = Math.max(1, section.offsetHeight - innerHeight);
        draw();
      };
      const observer = new ResizeObserver(measure);
      observer.observe(document.body);
      signal.addEventListener("abort", () => observer.disconnect());
      addEventListener(
        "scroll",
        () => {
          if (!frame) frame = requestAnimationFrame(draw);
        },
        { passive: true, signal },
      );
    }
    return () => stop.abort();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="work"
      aria-labelledby="work-title"
    >
      <div ref={pinRef} className="pin">
        {children}
      </div>
    </section>
  );
}
