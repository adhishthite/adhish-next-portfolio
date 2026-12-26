"use client";

import { type ReactNode, useEffect, useRef } from "react";

/** The share of the scroll that moves the track. Same as in experience.css. */
const REST = 0.04;
const MOVING = 0.93;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * The pinned section that turns vertical scroll into sideways movement. CSS
 * does the work (experience.css). This covers two gaps:
 *
 * 1. Browsers without scroll timelines, where it moves the track itself.
 * 2. Focus, find-in-page and anchors. The browser reveals a role that is out
 *    of view by scrolling the pinned box, so that offset goes to the page. A
 *    box cannot scroll past its left edge, so `--slack` moves everything right
 *    by the full travel and the box rests at that offset instead of at zero.
 */
export function Track({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = pin?.querySelector<HTMLElement>(".track");
    if (!section || !pin || !track) return;
    const stop = new AbortController();
    const { signal } = stop;
    const scripted = document.documentElement.dataset.axis === "js";
    let top = 0;
    let room = 1;
    let travel = 0;
    let frame = 0;

    const progress = () => clamp(((scrollY - top) / room - REST) / MOVING);
    const draw = () => {
      frame = 0;
      track.style.transform = travel
        ? `translate3d(${-progress() * travel}px, 0, 0)`
        : "";
    };
    const measure = () => {
      const pinned = getComputedStyle(pin).position === "sticky";
      top = section.getBoundingClientRect().top + scrollY;
      room = Math.max(1, section.offsetHeight - innerHeight);
      travel = pinned ? track.offsetWidth - pin.clientWidth : 0;
      pin.style.setProperty("--slack", `${travel}px`);
      pin.scrollLeft = travel;
      if (scripted) draw();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    signal.addEventListener("abort", () => observer.disconnect());

    /** Moves the page so that the track is `wanted` of the way along. */
    const moveTo = (wanted: number) => {
      pin.scrollLeft = travel;
      window.scrollTo({
        top: top + room * (REST + clamp(wanted) * MOVING),
        behavior: "instant",
      });
    };

    pin.addEventListener(
      "scroll",
      () => {
        const offset = pin.scrollLeft - travel;
        if (travel && Math.abs(offset) >= 1) {
          moveTo(progress() + offset / travel);
        }
      },
      { signal },
    );
    // The browser's own scroll down to a focused link also moves the track, so
    // check where the link ends up. Clicks are left alone.
    pin.addEventListener(
      "focusin",
      ({ target }) => {
        if (!travel || !(target instanceof HTMLElement)) return;
        if (!target.matches(":focus-visible")) return;
        requestAnimationFrame(() => {
          const link = target.getBoundingClientRect();
          const start = link.left - track.getBoundingClientRect().left;
          const shown = start - progress() * travel;
          const edge = pin.clientWidth * 0.06;
          if (shown < edge || shown + link.width > pin.clientWidth - edge) {
            moveTo((start - 2 * edge) / travel);
          } else {
            pin.scrollLeft = travel;
          }
        });
      },
      { signal },
    );
    if (scripted) {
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
