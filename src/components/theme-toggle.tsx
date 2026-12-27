"use client";

import { Moon, Sun } from "@phosphor-icons/react/ssr";
import { useTheme } from "next-themes";

let latest: ViewTransition | null = null;

/**
 * Switches light and dark. Where the browser can, the new theme spreads out
 * from the button like a lamp being turned up.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = (button: HTMLButtonElement) => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      // Set here so the new snapshot is right; next-themes stores the choice
      root.classList.remove("light", "dark");
      root.classList.add(next);
      root.style.colorScheme = next;
      setTheme(next);
    };

    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      apply();
      return;
    }

    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const reach = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    root.style.setProperty("--lamp-x", `${x}px`);
    root.style.setProperty("--lamp-y", `${y}px`);
    root.style.setProperty("--lamp-max", `${reach}px`);
    root.classList.add("theme-switching");
    const transition = document.startViewTransition(apply);
    latest = transition;
    transition.finished.finally(() => {
      // A quick second press has started its own by now
      if (latest === transition) root.classList.remove("theme-switching");
    });
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={(event) => toggle(event.currentTarget)}
    >
      {/* Both states render; CSS picks one, so nothing flashes on load */}
      <Moon aria-hidden className="dark:hidden" />
      <Sun aria-hidden className="hidden dark:block" />
      <span className="theme-label">
        <span className="dark:hidden">Dark</span>
        <span className="hidden dark:inline">Light</span>
        <span className="sr-only"> theme</span>
      </span>
    </button>
  );
}
