"use client";

import { useEffect, useRef, useState } from "react";

/** Kept while the visitor moves around the site, so Back finds the same list. */
let wasAll = false;

/**
 * Phone-only button that reveals the older projects. The rows are always in
 * the page; CSS hides them until the section carries data-all.
 */
export function ShowAll({
  count,
  extraIds,
}: {
  count: number;
  /** Rows that start hidden, so a link straight to one can reveal it */
  extraIds: string[];
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [all, setAll] = useState(wasAll);

  useEffect(() => {
    wasAll = all;
    ref.current?.closest("section")?.toggleAttribute("data-all", all);
  }, [all]);

  // The browser cannot scroll to a hidden row, so reveal it and go there
  useEffect(() => {
    const reveal = () => {
      const id = window.location.hash.slice(1);
      const row = extraIds.includes(id) ? document.getElementById(id) : null;
      if (!row || row.offsetHeight) return;
      ref.current?.closest("section")?.setAttribute("data-all", "");
      setAll(true);
      row.scrollIntoView({ behavior: "instant" });
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [extraIds]);

  return (
    <button
      ref={ref}
      type="button"
      className="show-all"
      aria-expanded={all}
      onClick={() => setAll(!all)}
    >
      {all ? "Show fewer projects" : `Show all ${count} projects`}
    </button>
  );
}
