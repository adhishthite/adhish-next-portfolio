"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Make `target` the place the next Tab starts from, without moving the page. */
function focusTarget(target: HTMLElement) {
  if (!target.hasAttribute("tabindex")) {
    target.tabIndex = -1;
    target.dataset.hashTarget = "";
  }
  target.focus({ preventScroll: true });
}

function targetOf(hash: string): HTMLElement | null {
  return hash.length > 1
    ? document.getElementById(decodeURIComponent(hash.slice(1)))
    : null;
}

/**
 * Links to a place on the current page scroll there every time, even when the
 * address already ends in that hash, and take keyboard focus with them.
 */
export function HashLinks() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    function follow(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const link = (event.target as Element).closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.target === "_blank" || link.hasAttribute("download")) return;
      if (
        link.origin !== location.origin ||
        link.pathname !== location.pathname ||
        link.search !== location.search
      ) {
        return;
      }
      const target = targetOf(link.hash);
      if (!target) return;
      // Stops next/link, which does nothing when the hash is unchanged
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      // Lenis listens for the same click and eases the scroll itself
      if (!document.documentElement.classList.contains("lenis")) {
        target.scrollIntoView();
      }
      focusTarget(target);
    }
    // Capture, so this runs before React hands the click to next/link
    document.addEventListener("click", follow, true);
    return () => document.removeEventListener("click", follow, true);
  }, []);

  // Arriving from another page: the router scrolls, and focus follows. On the
  // first load the browser has already done both.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!pathname) return;
    const target = targetOf(location.hash);
    if (target) focusTarget(target);
  }, [pathname]);

  return null;
}
