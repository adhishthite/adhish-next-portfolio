"use client";

import { CaretDown } from "@phosphor-icons/react/ssr";
import { type RefObject, useEffect, useRef, useState } from "react";
import type { BlogHeading } from "@/data/blog";
import { cn } from "@/lib/utils";

/** Headings above this line (fraction of viewport height) count as "read". */
const ACTIVE_LINE = 0.3;

/** Matches the rail breakpoint in article.css; below it the rail is hidden. */
const RAIL_QUERY = "(min-width: 75rem)";

/**
 * The rail stays mounted while CSS hides it on smaller screens, so its scroll
 * and geometry work is switched on only while it can actually be seen.
 */
function useRailVisible() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(RAIL_QUERY);
    const update = () => setVisible(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return visible;
}

function useActiveHeading(ids: string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const compute = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActive(elements[elements.length - 1].id);
        return;
      }
      const line = window.innerHeight * ACTIVE_LINE;
      let current: string | null = null;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
        else break;
      }
      setActive(current);
    };

    // Recompute once per frame on scroll and resize. Instant jumps (End key,
    // scrollTo) can carry a heading past the active line between frames, so
    // the observer alone misses them; it stays to catch headings that move
    // without a scroll, e.g. when a diagram above them renders.
    const observer = new IntersectionObserver(compute, {
      rootMargin: `0px 0px -${(1 - ACTIVE_LINE) * 100}% 0px`,
    });
    for (const el of elements) observer.observe(el);

    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        compute();
      });
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    compute();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ids, enabled]);

  return active;
}

/**
 * Wide diagrams widen symmetrically over the rail. While one overlaps the
 * sticky TOC, fade the TOC out instead of drawing the diagram on top of it.
 */
function useHiddenByBreakout(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const nav = ref.current;
      if (!nav) return;
      const rail = nav.getBoundingClientRect();
      const gap = 24;
      const overlaps = [
        ...document.querySelectorAll(".mermaid-frame[data-breakout]"),
      ].some((el) => {
        const box = el.getBoundingClientRect();
        return (
          box.right > rail.left &&
          box.left < rail.right &&
          box.bottom > rail.top - gap &&
          box.top < rail.bottom + gap
        );
      });
      setHidden(overlaps);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Diagrams render after hydration and can change size with the theme
    const observer = new MutationObserver(schedule);
    const body = document.getElementById("post-body");
    if (body) {
      observer.observe(body, {
        subtree: true,
        childList: true,
        attributeFilter: ["data-breakout"],
      });
    }
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ref, enabled]);

  return hidden;
}

function TocList({
  headings,
  active,
}: {
  headings: BlogHeading[];
  active?: string | null;
}) {
  return (
    <ol className="toc-list">
      {headings.map((heading) => (
        <li key={heading.id}>
          <a
            href={`#${heading.id}`}
            aria-current={heading.id === active ? "location" : undefined}
            data-depth={heading.depth}
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Sticky right-rail table of contents with the current section highlighted. */
export function TableOfContents({ headings }: { headings: BlogHeading[] }) {
  const [ids] = useState(() => headings.map((h) => h.id));
  const visible = useRailVisible();
  const active = useActiveHeading(ids, visible);
  const navRef = useRef<HTMLElement>(null);
  const hidden = useHiddenByBreakout(navRef, visible);

  return (
    <nav
      ref={navRef}
      aria-label="On this page"
      className={cn("toc", hidden && "invisible opacity-0")}
    >
      <p>On this page</p>
      <TocList headings={headings} active={active} />
    </nav>
  );
}

/** Collapsible version shown above the article where the rail does not fit. */
export function TableOfContentsDisclosure({
  headings,
}: {
  headings: BlogHeading[];
}) {
  return (
    <details className="toc-disclosure">
      <summary>
        On this page
        <CaretDown aria-hidden className="size-4" />
      </summary>
      <TocList headings={headings} />
    </details>
  );
}
