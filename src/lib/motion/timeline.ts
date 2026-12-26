/**
 * The Experience line draws down as the page scrolls, and each logo on it
 * reaches full size and colour as the line arrives. The first logo, the
 * current role, is complete from the start. Text never moves or fades.
 */
import { clamp } from "./device";
import type { Track } from "./scroll";

export function timelineTrack({
  line,
  logos,
}: {
  /** The fill inside the line's track */
  line: HTMLElement;
  /** Logo tiles in page order; each holds the image as its first child */
  logos: HTMLElement[];
}): Track {
  let points: number[] = [];
  let length = 1;
  const mark = (logo: HTMLElement) => logo.firstElementChild as HTMLElement;
  const track = line.parentElement as HTMLElement;

  return {
    measure() {
      // Read the untransformed centres
      for (const logo of logos) logo.style.transform = "";
      points = logos.map((logo) => {
        const box = logo.getBoundingClientRect();
        return scrollY + box.top + box.height / 2;
      });
      length = Math.max(1, (points.at(-1) ?? 0) - points[0]);
      track.style.height = `${length}px`;
    },
    update(y, viewport, still) {
      const head = still ? Number.POSITIVE_INFINITY : y + viewport * 0.68;
      line.style.transform = `scaleY(${clamp((head - points[0]) / length)})`;
      logos.forEach((logo, i) => {
        if (!i) return;
        const reached = clamp(1 + (head - points[i]) / 48);
        logo.style.transform = `scale(${0.78 + 0.22 * reached})`;
        mark(logo).style.opacity = String(0.47 + 0.53 * reached);
      });
    },
    destroy() {
      track.style.height = "";
      line.style.transform = "";
      for (const logo of logos) {
        logo.style.transform = "";
        mark(logo).style.opacity = "";
      }
    },
  };
}
