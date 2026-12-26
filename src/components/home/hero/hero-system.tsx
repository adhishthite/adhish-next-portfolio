"use client";

import {
  dustSvg,
  FULL_SYSTEM,
  posterSvg,
  VIEW_BOX,
} from "@/lib/motion/geometry";

/* Built here, on both sides, so the markup is not repeated in the page data */
const POSTER = posterSvg(FULL_SYSTEM);
const DUST = dustSvg();

/**
 * Markup of the theme drawing and its six switches, showing the full running
 * system. src/lib/motion/hero.ts drives it after hydration: it owns the
 * buttons' pressed state, the status line and the play control, so this
 * component holds no state and never renders twice.
 */
export function HeroSystem({ areas }: { areas: readonly string[] }) {
  return (
    <figure className="system">
      <div className="system-stage" data-hero-stage aria-hidden>
        <svg
          className="system-drawing"
          data-hero-poster
          viewBox={VIEW_BOX}
          preserveAspectRatio="none"
          focusable="false"
          dangerouslySetInnerHTML={{ __html: POSTER }}
        />
        <svg
          className="system-dust"
          viewBox={VIEW_BOX}
          preserveAspectRatio="none"
          focusable="false"
          dangerouslySetInnerHTML={{ __html: DUST }}
        />
        <canvas data-hero-canvas />
      </div>
      <figcaption className="system-note">
        <span className="needs-js">Choose how simulated requests move.</span>
        <span className="no-js">Simulated requests.</span>
        <button
          type="button"
          className="control system-play"
          data-hero-play
          hidden
        >
          Replay
        </button>
      </figcaption>
      <ul className="areas" aria-label="Areas in the drawing">
        {areas.map((label) => (
          <li key={label}>
            <button
              type="button"
              className="control area"
              aria-pressed="true"
              data-area
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
      <p className="sr-only" role="status" aria-live="off" data-hero-status />
    </figure>
  );
}
