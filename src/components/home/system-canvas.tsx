"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { readRgb } from "@/lib/color";
import { ROUTES, RUNS } from "@/lib/runs";

/** Refuses software rendering, which would cost more than it gives. */
function hasFastWebGL() {
  const gl = document.createElement("canvas").getContext("webgl2", {
    failIfMajorPerformanceCaveat: true,
  });
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return gl !== null;
}

function wantsStill() {
  const { connection, deviceMemory, hardwareConcurrency } =
    navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
  return (
    connection?.saveData === true ||
    (deviceMemory ?? 8) < 4 ||
    (hardwareConcurrency ?? 8) < 4
  );
}

const whenIdle = (run: () => void) => {
  if ("requestIdleCallback" in window) {
    const id = requestIdleCallback(run, { timeout: 4000 });
    return () => cancelIdleCallback(id);
  }
  const id = setTimeout(run, 1500);
  return () => clearTimeout(id);
};

/** Wait until the demo has finished growing into the system. */
const AFTER_INTRO = 4600;
/** The opening plays once a visit. Coming back finds the finished drawing. */
let opened = false;
/** A slower average than this, in ms, and the still drawing comes back. */
const TOO_SLOW = 30;

async function start(canvas: HTMLCanvasElement, seed: number, still: boolean) {
  const { createRunField } = await import("@/lib/run-field");
  const system = canvas.closest<HTMLElement>("[data-system]");
  if (!system) return () => {};
  const stop = new AbortController();
  const { signal } = stop;
  const field = createRunField(canvas, {
    count: RUNS,
    seed,
    keepBuffer: still,
  });

  let time = 40;
  let last = 0;
  let frame = 0;
  let onScreen = true;
  let frames = 0;
  let spent = 0;

  const paint = () => {
    const colors = Array.from({ length: ROUTES }, (_, i) => {
      const path = system.querySelector(`.system-lines .route-${i + 1}`);
      return readRgb(getComputedStyle(path ?? system).color);
    });
    field.setColors(colors);
    field.draw(time);
  };

  const tick = (now: number) => {
    const step = now - last;
    last = now;
    frame = requestAnimationFrame(tick);
    if (step < 200) {
      time += step / 1000;
      frames += 1;
      spent += step;
    }
    if (frames === 120) {
      if (spent / frames > TOO_SLOW) return end();
      frames = 0;
      spent = 0;
    }
    field.draw(time);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    const paused = system.dataset.paused !== undefined;
    if (still || paused || !onScreen || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const end = () => {
    if (signal.aborted) return;
    stop.abort();
    cancelAnimationFrame(frame);
    delete system.dataset.live;
    field.dispose();
  };

  const fit = () => {
    const lines = system.querySelector(".system-lines");
    field.resize(
      canvas.offsetWidth,
      canvas.offsetHeight,
      lines?.clientWidth ?? canvas.offsetWidth,
    );
  };
  const size = new ResizeObserver(() => {
    fit();
    field.draw(time);
  });
  size.observe(canvas);
  const seen = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });
  seen.observe(canvas);
  const theme = new MutationObserver(paint);
  theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  const pause = new MutationObserver(sync);
  pause.observe(system, { attributeFilter: ["data-paused"] });
  signal.addEventListener("abort", () => {
    for (const observer of [size, seen, theme, pause]) observer.disconnect();
  });
  document.addEventListener("visibilitychange", sync, { signal });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paint, {
    signal,
  });
  canvas.addEventListener("webglcontextlost", end, { signal });
  if (still) {
    // Screenshots and recordings move the clock themselves
    window.addEventListener(
      "runs-step",
      (event) => {
        time += (event as CustomEvent<number>).detail;
        field.draw(time);
      },
      { signal },
    );
  }

  fit();
  paint();
  system.dataset.live = "";
  sync();
  return end;
}

/**
 * Draws the hero's requests live once the page is idle. The SVG under it stays
 * as it is for reduced motion, save-data, weak devices and software WebGL.
 * `?runs=still` forces it on, one frame at a time, for screenshots.
 */
export function SystemCanvas({ seed }: { seed: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  // Before paint, so the opening never starts
  useLayoutEffect(() => {
    if (!opened) return;
    ref.current?.closest("[data-system]")?.toggleAttribute("data-opened", true);
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const still = new URLSearchParams(location.search).get("runs") === "still";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let end: (() => void) | undefined;
    let gone = false;
    let cancelIdle = () => {};
    const timer = setTimeout(
      () => {
        opened = true;
        cancelIdle = whenIdle(() => {
          if (gone || reduce.matches) return;
          if (!still && (wantsStill() || !hasFastWebGL())) return;
          start(canvas, seed, still)
            .then((stop) => {
              if (gone) stop();
              else end = stop;
            })
            .catch(() => {
              // The still drawing is already there
            });
        });
      },
      still || opened ? 0 : AFTER_INTRO,
    );
    const onReduce = () => reduce.matches && end?.();
    reduce.addEventListener("change", onReduce);
    return () => {
      gone = true;
      clearTimeout(timer);
      cancelIdle();
      reduce.removeEventListener("change", onReduce);
      end?.();
    };
  }, [seed]);

  // The wrapper in hero.tsx hides it from assistive technology
  return <canvas ref={ref} />;
}

/** Shown only while the drawing is live. */
export function PauseButton() {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      className="icon-button pause"
      onClick={(event) => {
        event.currentTarget
          .closest("[data-system]")
          ?.toggleAttribute("data-paused", !paused);
        setPaused(!paused);
      }}
    >
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <path
          fill="currentColor"
          d={
            paused
              ? "M6 3.5v13l11-6.5z"
              : "M5 3.5h3.5v13H5zM11.5 3.5H15v13h-3.5z"
          }
        />
      </svg>
      <span className="sr-only">
        {paused ? "Play the drawing" : "Pause the drawing"}
      </span>
    </button>
  );
}
