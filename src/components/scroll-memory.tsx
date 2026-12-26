"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

const STORE = "scroll-positions";

/** One id per history entry, or the address where browsers have no such id. */
const entry = () => window.navigation?.currentEntry?.key ?? location.href;

const trim = (path: string) => path.replace(/(.)\/$/, "$1");

/**
 * Puts Back and Forward where the reader was, at once. Left alone, the browser
 * goes to the entry's #anchor when it has one, and glides there from the top.
 * Reloads and visits from other sites keep the browser's own restoration.
 */
export function ScrollMemory() {
  const pathname = usePathname();
  const shown = useRef(pathname);
  const wanted = useRef<number | undefined>(undefined);

  useLayoutEffect(() => {
    shown.current = pathname;
    if (wanted.current === undefined) return;
    window.scrollTo({ top: wanted.current, behavior: "instant" });
    wanted.current = undefined;
  }, [pathname]);

  useEffect(() => {
    const stop = new AbortController();
    const { signal } = stop;
    let positions: Record<string, number> = {};
    try {
      positions = JSON.parse(sessionStorage.getItem(STORE) ?? "{}");
    } catch {
      // Storage is blocked: positions last until the next full load
    }

    const takeOver = () => {
      history.scrollRestoration = "manual";
    };
    if (document.readyState === "complete") takeOver();
    addEventListener("pageshow", takeOver, { signal });
    addEventListener(
      "pagehide",
      () => {
        history.scrollRestoration = "auto";
        try {
          sessionStorage.setItem(STORE, JSON.stringify(positions));
        } catch {
          // As above
        }
      },
      { signal },
    );
    addEventListener(
      "scroll",
      () => {
        positions[entry()] = Math.round(scrollY);
      },
      { passive: true, signal },
    );
    addEventListener(
      "popstate",
      () => {
        const top = positions[entry()] ?? 0;
        if (trim(location.pathname) === trim(shown.current)) {
          window.scrollTo({ top, behavior: "instant" });
        } else {
          wanted.current = top;
        }
      },
      { signal },
    );
    return () => stop.abort();
  }, []);

  return null;
}
