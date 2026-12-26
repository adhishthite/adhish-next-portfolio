"use client";

import { useMemo, useState } from "react";
import { HeroCanvas } from "./hero-canvas";
import { drawSystem, FULL_SYSTEM, VIEW_BOX } from "./system-form";

interface Area {
  label: string;
  effect: string;
}

/**
 * The theme drawing and its six switches. The server renders the full system;
 * each button takes its area out of the flow or puts it back.
 */
export function HeroSystem({ areas }: { areas: readonly Area[] }) {
  const [state, setState] = useState(FULL_SYSTEM);
  const [touched, setTouched] = useState(false);
  const drawing = useMemo(() => drawSystem(state), [state]);
  const active = areas.filter((_, i) => state & (1 << i));

  return (
    <figure className="system" data-hero-system>
      <div className="system-stage" data-hero-stage aria-hidden>
        <svg
          className="system-drawing"
          data-hero-fallback
          viewBox={VIEW_BOX}
          preserveAspectRatio="none"
          focusable="false"
          dangerouslySetInnerHTML={{ __html: drawing }}
        />
        <HeroCanvas state={state} touched={touched} onStateChange={setState} />
      </div>
      <figcaption className="system-note">
        <span>
          Simulated requests.
          <span className="needs-js"> Switch any area off or on.</span>
        </span>
        {/* The pause or replay control of the animated drawing goes here */}
        <span data-hero-controls />
      </figcaption>
      <ul className="areas" aria-label="Areas in the drawing">
        {areas.map((area, i) => (
          <li key={area.label}>
            <button
              type="button"
              className="control area"
              aria-pressed={Boolean(state & (1 << i))}
              data-area={i}
              onClick={() => {
                setTouched(true);
                setState((current) => current ^ (1 << i));
              }}
            >
              {area.label}
            </button>
          </li>
        ))}
      </ul>
      <p className="sr-only" role="status">
        {touched
          ? active.map((area) => area.effect).join(" ") ||
            "Requests follow one path."
          : ""}
      </p>
    </figure>
  );
}
