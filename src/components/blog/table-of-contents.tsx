"use client";

import { useEffect, useState } from "react";
import type { BlogHeading } from "@/data/blog";

/**
 * The last heading above the upper third of the window. The root is stretched
 * far upwards, so a heading stays "in view" once it has been passed and no
 * scroll handler is needed.
 */
function useActiveHeading(headings: readonly BlogHeading[]) {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const passed = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) passed.add(target.id);
          else passed.delete(target.id);
        }
        setActive(headings.findLast(({ id }) => passed.has(id))?.id);
      },
      { rootMargin: "1000000px 0px -66% 0px" },
    );
    for (const { id } of headings) {
      const heading = document.getElementById(id);
      if (heading) observer.observe(heading);
    }
    return () => observer.disconnect();
  }, [headings]);
  return active;
}

function Items({
  headings,
  active,
}: {
  headings: readonly BlogHeading[];
  active?: string;
}) {
  return (
    <ol>
      {headings.map(({ id, text, depth }) => (
        <li key={id} data-depth={depth}>
          <a
            href={`#${id}`}
            aria-current={id === active ? "location" : undefined}
          >
            {text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Beside the text on wide screens, a closed disclosure above it on others. */
export function TableOfContents({
  headings,
}: {
  headings: readonly BlogHeading[];
}) {
  const active = useActiveHeading(headings);
  return (
    <>
      <details className="toc-fold">
        <summary>On this page</summary>
        <Items headings={headings} />
      </details>
      <nav className="toc" aria-label="On this page">
        <Items headings={headings} active={active} />
      </nav>
    </>
  );
}
