"use client";

import { useEffect } from "react";
import { toggleScheme, watchScheme } from "@/lib/theme";

/**
 * Both states are in the markup and CSS shows the one that applies, so the
 * label is right before hydration and when the system scheme changes.
 */
export function ThemeToggle() {
  useEffect(watchScheme, []);
  return (
    <button type="button" className="icon-button" onClick={toggleScheme}>
      <span className="when-light">
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
            d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z"
          />
        </svg>
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="when-dark">
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.75">
            <circle cx="10" cy="10" r="3.4" />
            <path
              strokeLinecap="round"
              d="M10 1.8v1.6M10 16.6v1.6M1.8 10h1.6M16.6 10h1.6M4.2 4.2l1.1 1.1M14.7 14.7l1.1 1.1M4.2 15.8l1.1-1.1M14.7 5.3l1.1-1.1"
            />
          </g>
        </svg>
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  );
}
