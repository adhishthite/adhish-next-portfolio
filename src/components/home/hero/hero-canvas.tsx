"use client";

/**
 * Mounting point for the animated drawing (particle canvas, opening sequence,
 * pointer depth). It sits inside .system-stage, on top of the static SVG,
 * which stays as the reduced-motion, no-JS and no-WebGL picture.
 *
 * `state` is the bit mask of switched-on areas. `touched` turns true on the
 * reader's first click, which ends any scripted sequence. To show the canvas
 * in place of the SVG, set data-live on the closest [data-hero-stage].
 */
export function HeroCanvas(_props: {
  state: number;
  touched: boolean;
  onStateChange: (state: number) => void;
}) {
  return null;
}
