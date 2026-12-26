"use client";

import {
  type RefObject,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { readRgb } from "@/lib/color";

interface MermaidProps {
  chart: string;
}

type Rgb = [number, number, number];

const hex = ([r, g, b]: Rgb) =>
  `#${[r, g, b]
    .map((c) =>
      Math.round(c * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;

/** Blend `a` over `b`; amount 0 = b, 1 = a. */
const mix = (a: Rgb, b: Rgb, amount: number): Rgb => [
  a[0] * amount + b[0] * (1 - amount),
  a[1] * amount + b[1] * (1 - amount),
  a[2] * amount + b[2] * (1 - amount),
];

const isDark = () => {
  const { theme } = document.documentElement.dataset;
  return theme
    ? theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
};

/** Mermaid "base" theme variables built from the live CSS tokens. */
function readThemeVariables() {
  const probe = document.body.appendChild(document.createElement("span"));
  const token = (name: string): Rgb => {
    probe.style.color = `var(--${name})`;
    return readRgb(getComputedStyle(probe).color);
  };

  const dark = isDark();
  const fg = token("ink");
  const card = token("raised");
  const bg = token("ground");
  const muted = token("quiet");
  const accent = token("action");
  probe.remove();

  const node = mix(fg, card, dark ? 0.07 : 0.04);
  const nodeBorder = mix(fg, card, dark ? 0.3 : 0.24);
  const subtle = mix(fg, card, 0.12);
  const tint = mix(accent, card, dark ? 0.14 : 0.08);

  return {
    darkMode: dark,
    fontFamily: getComputedStyle(document.body).fontFamily,
    fontSize: "14px",
    background: hex(card),
    textColor: hex(fg),
    titleColor: hex(fg),
    lineColor: hex(muted),
    primaryColor: hex(node),
    primaryTextColor: hex(fg),
    primaryBorderColor: hex(nodeBorder),
    secondaryColor: hex(tint),
    secondaryTextColor: hex(fg),
    secondaryBorderColor: hex(mix(accent, card, 0.45)),
    tertiaryColor: hex(bg),
    tertiaryTextColor: hex(fg),
    tertiaryBorderColor: hex(subtle),
    mainBkg: hex(node),
    nodeBorder: hex(nodeBorder),
    nodeTextColor: hex(fg),
    clusterBkg: hex(mix(fg, card, dark ? 0.025 : 0.018)),
    clusterBorder: hex(subtle),
    edgeLabelBackground: hex(card),
    // sequence diagrams
    actorBkg: hex(node),
    actorBorder: hex(nodeBorder),
    actorTextColor: hex(fg),
    actorLineColor: hex(subtle),
    signalColor: hex(muted),
    signalTextColor: hex(fg),
    labelBoxBkgColor: hex(node),
    labelBoxBorderColor: hex(nodeBorder),
    labelTextColor: hex(fg),
    loopTextColor: hex(muted),
    activationBkgColor: hex(tint),
    activationBorderColor: hex(mix(accent, card, 0.6)),
    sequenceNumberColor: hex(card),
    noteBkgColor: hex(tint),
    noteBorderColor: hex(mix(accent, card, 0.45)),
    noteTextColor: hex(fg),
    // state + er diagrams
    labelColor: hex(fg),
    altBackground: hex(bg),
    attributeBackgroundColorOdd: hex(card),
    attributeBackgroundColorEven: hex(node),
  };
}

/** The scheme in force, whether the system or the toggle set it. */
function useScheme() {
  const [scheme, setScheme] = useState<"light" | "dark" | null>(null);
  useEffect(() => {
    const read = () => setScheme(isDark() ? "dark" : "light");
    read();
    const toggle = new MutationObserver(read);
    toggle.observe(document.documentElement, {
      attributeFilter: ["data-theme"],
    });
    const system = matchMedia("(prefers-color-scheme: dark)");
    system.addEventListener("change", read);
    return () => {
      toggle.disconnect();
      system.removeEventListener("change", read);
    };
  }, []);
  return scheme;
}

/**
 * Below this fitted scale (14px labels render at ~9px) the diagram is still
 * shown whole, but gets a "View full size" button that opens it unscaled.
 */
const LEGIBLE_SCALE = 0.65;

/** Widen the frame only when fitting the column would shrink below ~0.87. */
const BREAKOUT_AT = 1.15;

/** Horizontal padding + border of `.mermaid-frame`, kept in sync with article.css. */
function frameChrome(frame: HTMLElement) {
  const style = getComputedStyle(frame);
  return (
    Number.parseFloat(style.paddingLeft) +
    Number.parseFloat(style.paddingRight) +
    Number.parseFloat(style.borderLeftWidth) +
    Number.parseFloat(style.borderRightWidth)
  );
}

/**
 * The SVG always scales down to fit its frame (viewBox scaling, never
 * clipped). A diagram wider than the text column widens its frame to the right,
 * up to the page margin. Returns true when the fitted scale
 * is too small to read comfortably.
 */
function useFittedDiagram(
  ref: RefObject<HTMLDivElement | null>,
  svg: string,
): boolean {
  const [tooSmall, setTooSmall] = useState(false);

  useEffect(() => {
    const frame = ref.current;
    const el = frame?.querySelector("svg");
    const column = frame?.closest<HTMLElement>(".article");
    if (!frame || !el || !column) return;
    const natural = el.viewBox.baseVal?.width;
    if (!natural) return;

    const fit = () => {
      const columnWidth = column.clientWidth;
      const box = column.getBoundingClientRect();
      const page = column.closest<HTMLElement>(".wrap");
      const edge = page ? getComputedStyle(page) : null;
      const right = page
        ? page.getBoundingClientRect().right -
          Number.parseFloat(edge?.paddingRight ?? "0") -
          box.right
        : 0;
      const chrome = frameChrome(frame);
      // Slightly-too-wide diagrams just shrink a little; ragged frames that
      // stick out by a few pixels look like a mistake
      const needsRoom = natural > (columnWidth - chrome) * BREAKOUT_AT;
      const extra = needsRoom
        ? Math.floor(
            Math.max(0, Math.min(right, natural + chrome - columnWidth)),
          )
        : 0;
      frame.style.marginRight = extra > 0 ? `${-extra}px` : "";

      const inner = columnWidth + extra - chrome;
      setTooSmall(inner / natural < LEGIBLE_SCALE);
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(column);
    return () => observer.disconnect();
  }, [ref, svg]);

  return tooSmall;
}

/**
 * Diagrams are rendered on the client and Mermaid is a heavy import (graph
 * layout runs on the main thread), so wait until the placeholder is within a
 * screen or so of the viewport instead of rendering every diagram on load.
 */
function useNearViewport(ref: RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (near || !el) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, near]);

  return near;
}

/**
 * Full-viewport view of a diagram at its natural size with two-axis
 * scrolling. Native <dialog>: focus trap, Esc and top-layer for free.
 */
function DiagramDialog({
  svg,
  width,
  dialogRef,
  onClose,
}: {
  svg: string | null;
  width: number | null;
  dialogRef: RefObject<HTMLDialogElement | null>;
  onClose: () => void;
}) {
  return (
    <dialog
      ref={dialogRef}
      aria-label="Diagram, full size"
      className="mermaid-dialog"
      onClose={onClose}
      onClick={(event) => {
        // Clicks on the ::backdrop are dispatched to the dialog itself
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="mermaid-dialog-bar">
        <p>Diagram, full size</p>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close full-size diagram"
          className="icon-button"
        >
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <path
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              d="m5 5 10 10M15 5 5 15"
            />
          </svg>
        </button>
      </div>
      {svg && (
        <div className="mermaid-dialog-scroll">
          <div
            className="mermaid-dialog-svg"
            style={width ? { width } : undefined}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </div>
      )}
    </dialog>
  );
}

export function Mermaid({ chart }: MermaidProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const scheme = useScheme();
  const [rendered, setRendered] = useState<{ id: string; svg: string }>({
    id: "",
    svg: "",
  });
  const [failed, setFailed] = useState(false);
  // Natural SVG width while the full-size dialog is open, else null
  const [fullWidth, setFullWidth] = useState<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const placeholderRef = useRef<HTMLDivElement>(null);
  const near = useNearViewport(placeholderRef);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const svg = rendered.svg;
  const tooSmall = useFittedDiagram(frameRef, svg);

  useEffect(() => {
    if (!scheme || !near) return;
    let cancelled = false;

    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: "base",
          securityLevel: "strict",
          themeVariables: readThemeVariables(),
          // Spacing, wrapping and text sizes keep diagrams compact: Mermaid
          // 13's own layout engine draws taller ones by default
          flowchart: {
            curve: "basis",
            padding: 14,
            wrappingWidth: 320,
            nodeSpacing: 40,
            rankSpacing: 24,
          },
          sequence: {
            mirrorActors: false,
            actorFontSize: 16,
            messageFontSize: 16,
            noteFontSize: 16,
          },
        });
        const renderId = `mermaid-${id}-${scheme}`;
        const result = await mermaid.render(renderId, chart);
        if (!cancelled) {
          setRendered({ id: renderId, svg: result.svg });
          setFailed(false);
        }
      } catch (error) {
        console.error("Mermaid render error:", error);
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [chart, id, scheme, near]);

  const openFullSize = useCallback(() => {
    const dialog = dialogRef.current;
    const natural =
      frameRef.current?.querySelector("svg")?.viewBox.baseVal?.width;
    if (!dialog || dialog.open || !natural) return;
    setFullWidth(natural);
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
  }, []);

  const handleClose = useCallback(() => {
    setFullWidth(null);
    document.documentElement.style.overflow = "";
    triggerRef.current?.focus();
  }, []);

  // Never leave the page scroll-locked if the post unmounts mid-view
  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
    },
    [],
  );

  if (failed) {
    return (
      <pre className="mermaid-fallback">
        <code>{chart}</code>
      </pre>
    );
  }

  if (!svg) {
    return (
      <>
        <div ref={placeholderRef} className="mermaid-frame" aria-busy="true">
          <span className="sr-only">Loading diagram</span>
          <div aria-hidden className="mermaid-skeleton" />
        </div>
        <noscript>
          <pre className="mermaid-fallback">
            <code>{chart}</code>
          </pre>
        </noscript>
      </>
    );
  }

  return (
    <div
      ref={frameRef}
      className="mermaid-frame"
      data-zoomable={tooSmall || undefined}
    >
      {/* biome-ignore lint/a11y/noStaticElementInteractions: mouse shortcut; keyboard users get the "View full size" button */}
      <div
        className="mermaid-svg"
        onClick={tooSmall ? openFullSize : undefined}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      {tooSmall && (
        <>
          <button
            ref={triggerRef}
            type="button"
            onClick={openFullSize}
            aria-haspopup="dialog"
            className="button mermaid-expand"
          >
            View full size
          </button>
          <DiagramDialog
            dialogRef={dialogRef}
            onClose={handleClose}
            // Unique ids so the copy's <style> and arrow markers don't
            // collide with the inline diagram's
            width={fullWidth}
            svg={
              fullWidth
                ? svg.replaceAll(rendered.id, `${rendered.id}-full`)
                : null
            }
          />
        </>
      )}
    </div>
  );
}
