"use client";

import { type ReactNode, useEffect, useRef } from "react";

/** Where on the screen a row counts as being read, in px: level with the section name and year. */
const READING_LINE = 160;
/** Over the last stretch of the page the line glides down, so the final rows get a turn. */
const END_STRETCH = 450;
/** Where it ends up, as a fraction of the screen height */
const END_LINE = 0.9;

function distance(row: DOMRect, y: number) {
  if (y < row.top) return row.top - y;
  return y > row.bottom ? y - row.bottom : 0;
}

function nearest(items: HTMLElement[], y: number) {
  let best = items[0];
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const item of items) {
    const d = distance(item.getBoundingClientRect(), y);
    if (d < bestDistance) {
      best = item;
      bestDistance = d;
    }
  }
  return best;
}

/** What the homepage looked like when the visitor left it. */
let lastVisit = { hash: "", open: [] as string[], y: 0 };

let poppedAt = Number.NEGATIVE_INFINITY;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    poppedAt = performance.now();
  });
}
/** True when Back or Forward, and not a link, brought the visitor here. */
const cameBack = () => performance.now() - poppedAt < 2000;

/**
 * Wraps the homepage index. Lifts the title of the row being read, rolls the
 * year beside Experience, and keeps the open row in the address bar so it can
 * be linked. The rows themselves work without any of this.
 */
export function IndexMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  // The year rolls on any wide screen; the reading line is for mouse users only
  useEffect(() => {
    const index = ref.current;
    if (!index) return;
    const wide = window.matchMedia("(min-width: 681px)");
    const mouse = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const items = [...index.querySelectorAll<HTMLElement>(".item")];
    const roles = items.filter((item) => item.dataset.year);
    const years = [...new Set(roles.map((item) => item.dataset.year))];

    let frame = 0;
    let current: HTMLElement | null = null;

    const update = () => {
      frame = 0;
      const view = window.innerHeight;
      const left =
        document.documentElement.scrollHeight - view - window.scrollY;
      const glide = Math.max(0, 1 - left / END_STRETCH);
      const y = READING_LINE + glide * (view * END_LINE - READING_LINE);

      const year = years.indexOf(nearest(roles, y).dataset.year);
      index.style.setProperty("--year-index", String(year));

      if (!mouse.matches) return;
      // The pointer wins over the keyboard, and both win over the scroll position
      const held =
        index.querySelector(".row:hover") ??
        index.querySelector(".row:focus-visible");
      const next = held?.closest<HTMLElement>(".item") ?? nearest(items, y);
      if (next !== current) {
        current?.removeAttribute("data-reading");
        next.setAttribute("data-reading", "");
        current = next;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const events = [
      "pointerover",
      "pointerleave",
      "focusin",
      "focusout",
    ] as const;
    const start = () => {
      index.toggleAttribute("data-reading-on", mouse.matches);
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      for (const event of events) index.addEventListener(event, schedule);
      schedule();
    };
    const stop = () => {
      index.removeAttribute("data-reading-on");
      current?.removeAttribute("data-reading");
      current = null;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      for (const event of events) index.removeEventListener(event, schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const sync = () => {
      stop();
      if (wide.matches) start();
    };
    sync();
    wide.addEventListener("change", sync);
    mouse.addEventListener("change", sync);
    return () => {
      wide.removeEventListener("change", sync);
      mouse.removeEventListener("change", sync);
      stop();
    };
  }, []);

  // Open row <-> address bar, and the way back from a post
  useEffect(() => {
    const index = ref.current;
    if (!index) return;

    const openRows = () => [
      ...index.querySelectorAll<HTMLElement>(".item:has(> details[open])"),
    ];
    /** Opens at once: an animated height would move whatever is scrolled to. */
    const open = (id: string) => {
      const details = document
        .getElementById(id)
        ?.querySelector<HTMLDetailsElement>(":scope > details");
      if (!details || details.open) return;
      details.setAttribute("data-still", "");
      details.open = true;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => details.removeAttribute("data-still")),
      );
    };
    const openFromHash = () => open(window.location.hash.slice(1));
    const onToggle = (event: Event) => {
      const details = event.target as HTMLDetailsElement;
      const id = details.parentElement?.id;
      if (!id) return;
      const isCurrent = window.location.hash === `#${id}`;
      if (details.open && !isCurrent && !details.hasAttribute("data-still")) {
        window.history.replaceState(null, "", `#${id}`);
      } else if (!details.open && isCurrent) {
        const other = openRows().at(-1)?.id;
        window.history.replaceState(
          null,
          "",
          other ? `#${other}` : window.location.pathname,
        );
      }
    };
    const home = window.location.pathname;
    const remember = () => {
      // Events can still arrive while the next page is taking over
      if (window.location.pathname !== home) return;
      lastVisit = {
        hash: window.location.hash,
        open: openRows().map((row) => row.id),
        y: window.scrollY,
      };
    };

    openFromHash();
    // With a hash in the address, Back would jump to that row instead of
    // returning to where the visitor was reading
    const { hash, open: ids, y } = lastVisit;
    if (hash && hash === window.location.hash && cameBack()) {
      ids.forEach(open);
      window.scrollTo({ top: y, behavior: "instant" });
      requestAnimationFrame(() =>
        window.scrollTo({ top: y, behavior: "instant" }),
      );
    }
    window.addEventListener("hashchange", openFromHash);
    window.addEventListener("scrollend", remember);
    // Before a link takes over
    document.addEventListener("click", remember, true);
    // toggle does not bubble, so listen on the way down
    index.addEventListener("toggle", onToggle, true);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      window.removeEventListener("scrollend", remember);
      document.removeEventListener("click", remember, true);
      index.removeEventListener("toggle", onToggle, true);
    };
  }, []);

  return (
    <div ref={ref} className="index">
      {children}
    </div>
  );
}
