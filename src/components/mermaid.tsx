"use client";

import { ArrowsOut, X } from "@phosphor-icons/react/ssr";
import {
  type RefObject,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  hexHue,
  mixRgb,
  oklchToHex,
  oklchToRgb,
  type Rgb,
  rgbToHex,
  withHue,
} from "@/lib/color";

interface MermaidProps {
  chart: string;
}

/** Mermaid "base" theme variables built from the live CSS tokens. */
function readThemeVariables() {
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  // Mermaid cannot parse oklch(), so every token is converted to sRGB
  const token = (name: string): Rgb =>
    oklchToRgb(styles.getPropertyValue(`--${name}`));

  const dark = root.classList.contains("dark");
  const fg = token("ink");
  const card = token("surface");
  const bg = token("ground");
  const muted = token("slate");
  const accent = token("action");

  const node = mixRgb(accent, card, dark ? 0.14 : 0.07);
  const nodeBorder = mixRgb(accent, card, dark ? 0.55 : 0.45);
  const subtle = mixRgb(fg, card, dark ? 0.16 : 0.12);
  const tint = mixRgb(token("second"), card, dark ? 0.16 : 0.09);
  const tintBorder = mixRgb(token("second"), card, 0.5);
  const hex = rgbToHex;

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
    secondaryBorderColor: hex(tintBorder),
    tertiaryColor: hex(bg),
    tertiaryTextColor: hex(fg),
    tertiaryBorderColor: hex(subtle),
    mainBkg: hex(node),
    nodeBorder: hex(nodeBorder),
    nodeTextColor: hex(fg),
    clusterBkg: hex(mixRgb(fg, card, dark ? 0.025 : 0.018)),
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
    activationBorderColor: hex(tintBorder),
    sequenceNumberColor: hex(card),
    noteBkgColor: hex(tint),
    noteBorderColor: hex(tintBorder),
    noteTextColor: hex(fg),
    // state + er diagrams
    labelColor: hex(fg),
    altBackground: hex(bg),
    attributeBackgroundColorOdd: hex(card),
    attributeBackgroundColorEven: hex(node),
  };
}

/**
 * Some posts give nodes a bright fixed fill with white text, which fails
 * contrast. Keep each fill's hue, so the groups stay apart and match the text,
 * and take lightness, outline and label colour from the theme.
 */
function themeNodeStyles(chart: string): string {
  const styles = getComputedStyle(document.documentElement);
  const token = (name: string) => styles.getPropertyValue(`--${name}`).trim();
  return chart.replace(
    /^(\s*(?:style|classDef)\s+\S+\s+)(.*)$/gm,
    (line, head: string, rules: string) => {
      const fill = rules.match(/fill:\s*(#(?:[\da-f]{6}|[\da-f]{3}))\b/i)?.[1];
      if (!fill) return line;
      const hue = hexHue(fill);
      const themed = [
        `fill:${oklchToHex(withHue(token("diagram-fill"), hue))}`,
        `stroke:${oklchToHex(withHue(token("diagram-line"), hue))}`,
        `color:${oklchToHex(token("ink"))}`,
      ];
      const rest = rules
        .split(",")
        .filter((rule) => !/^\s*(fill|stroke|color):/i.test(rule));
      return head + [...themed, ...rest].join(",");
    },
  );
}

/** Changes whenever next-themes toggles the class on <html>. */
function useThemeClass() {
  const [themeClass, setThemeClass] = useState<string | null>(null);
  useEffect(() => {
    const root = document.documentElement;
    const read = () =>
      setThemeClass(root.classList.contains("dark") ? "dark" : "light");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return themeClass;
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
 * clipped). A diagram wider than the text column widens its frame evenly on
 * both sides, up to the page container. Returns true when the fitted scale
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
      const page = column.closest<HTMLElement>(".wrap");
      // The frame widens evenly, so it is limited by the room on the left
      const room = page
        ? Math.min(
            column.getBoundingClientRect().left -
              page.getBoundingClientRect().left,
            (page.clientWidth - columnWidth) / 2,
          )
        : 0;
      const pageWidth = columnWidth + Math.max(0, room) * 2;
      const chrome = frameChrome(frame);
      // Slightly-too-wide diagrams just shrink a little; ragged frames that
      // stick out by a few pixels look like a mistake
      const needsRoom = natural > (columnWidth - chrome) * BREAKOUT_AT;
      const wanted = needsRoom ? Math.min(pageWidth, natural + chrome) : 0;
      const extra = Math.max(0, Math.floor((wanted - columnWidth) / 2));

      frame.toggleAttribute("data-breakout", extra > 0);
      frame.style.marginInline = extra > 0 ? `${-extra}px` : "";

      const inner = columnWidth + extra * 2 - chrome;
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
        <p>Diagram at full size</p>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close full-size diagram"
          className="mermaid-dialog-close"
        >
          <X aria-hidden className="size-5" />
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
  const themeClass = useThemeClass();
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
    if (!themeClass || !near) return;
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
        const renderId = `mermaid-${id}-${themeClass}`;
        const result = await mermaid.render(renderId, themeNodeStyles(chart));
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
  }, [chart, id, themeClass, near]);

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
      <div ref={placeholderRef} className="mermaid-frame" aria-busy="true">
        <span className="sr-only">Loading diagram</span>
        <div aria-hidden className="mermaid-skeleton" />
      </div>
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
            className="mermaid-expand"
          >
            <ArrowsOut aria-hidden className="size-3.5" />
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
