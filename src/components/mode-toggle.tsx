"use client";

import { Moon, Sun } from "@phosphor-icons/react/ssr";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import { flushSync } from "react-dom";

/** `grounds` are the two page colours as hex, for the browser chrome */
export function ModeToggle({
  grounds,
}: {
  grounds: { light: string; dark: string };
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();

  // The browser chrome follows the page ground, including a manual switch.
  // Each navigation renders the media-specific values again.
  useEffect(() => {
    if (!resolvedTheme) return;
    const ground = resolvedTheme === "dark" ? grounds.dark : grounds.light;
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.setAttribute("content", ground);
    }
  }, [resolvedTheme, pathname, grounds.light, grounds.dark]);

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
