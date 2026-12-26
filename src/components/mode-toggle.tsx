"use client";

import { Moon, Sun } from "@phosphor-icons/react/ssr";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import { flushSync } from "react-dom";
import { oklchToHex } from "@/lib/color";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // The browser chrome follows the page ground, including a manual switch
  useEffect(() => {
    if (!resolvedTheme) return;
    const ground = getComputedStyle(document.documentElement).getPropertyValue(
      "--ground",
    );
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.setAttribute("content", oklchToHex(ground));
    }
  }, [resolvedTheme]);

  const toggle = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || still) {
      setTheme(next);
      return;
    }
    document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
  };

  return (
    <button
      type="button"
      aria-label="Toggle dark theme"
      aria-pressed={resolvedTheme ? resolvedTheme === "dark" : undefined}
      onClick={toggle}
      className="control theme-toggle rounded-full"
    >
      {/* Both icons render; CSS picks one so there is no hydration flash */}
      <Moon aria-hidden className="size-5.25 dark:hidden" />
      <Sun aria-hidden className="hidden size-5.25 dark:block" />
    </button>
  );
}
