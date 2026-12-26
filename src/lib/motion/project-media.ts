/**
 * Project pictures move a little inside their frames as they scroll into
 * view. At rest each one sits exactly in its frame:
 *
 * - `settle`: the screenshot grows into the frame, never beyond it
 * - `chart`: the benchmark card rises and its bars run
 * - `rise`: the app panel slides up
 */
import { clamp } from "./device";
import type { Track } from "./scroll";

export function mediaTrack({
  settle,
  chart,
  rise,
}: {
  settle: HTMLElement[];
  chart: HTMLElement | null;
  rise: HTMLElement[];
}): Track {
  const bars = [...(chart?.querySelectorAll<HTMLElement>("[data-bar]") ?? [])];
  const times = bars.map((bar) => Number(bar.dataset.bar));
  const slowest = Math.max(...times);
  const items = [...settle, ...(chart ? [chart] : []), ...rise];
  let frames: [top: number, height: number][] = [];

  function destroy() {
    for (const element of [...items, ...bars]) element.style.transform = "";
  }

  return {
    measure() {
      frames = items.map((element) => {
        const frame = element.closest("[data-media-frame]") ?? element;
        const box = frame.getBoundingClientRect();
        return [box.top + scrollY, box.height];
      });
    },
    update(y, viewport, still, compact) {
      if (still) {
        destroy();
        return;
      }
      const depth = compact ? 0.45 : 1;
      items.forEach((element, i) => {
        const [top, height] = frames[i];
        const entered = clamp(
          (viewport + y - top) / (height + viewport * 0.09),
        );
        const left = 1 - entered;
        if (element === chart) {
          element.style.transform = `translateY(${14 * left * depth}px)`;
          // Equal speed for every bar, so the fastest finishes first
          bars.forEach((bar, j) => {
            const run = clamp(((entered - 0.12) * slowest) / (times[j] * 0.82));
            bar.style.transform = `scaleX(${run})`;
          });
        } else if (settle.includes(element)) {
          element.style.transform = `scale(${1 - 0.065 * left * depth})`;
        } else {
          element.style.transform = `translateY(${21 * left * depth}%)`;
        }
      });
    },
    destroy,
  };
}
