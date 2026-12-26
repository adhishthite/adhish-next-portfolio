/**
 * Behaviour of the hero drawing: the six switches, the opening sequence with
 * its pause and replay control, and pointer depth. The server renders the
 * settled drawing as SVG; the particle scene takes over when the device can
 * draw it. Everything here writes to the DOM directly, outside React.
 */
import type { Rgb } from "@/lib/color";
import { clamp, constrained } from "./device";
import { FULL_SYSTEM, posterSvg } from "./geometry";
import type { Field } from "./particles";

/** Areas switched on after each step of the opening */
const STEPS = [0, 1, 3, 7, 15, 31, FULL_SYSTEM];
/** The points gather, then one area joins each second */
const GATHER = 1110;
const FIRST_STEP = 1250;
const STEP = 1000;
const MORPH = 890;
const DURATION = 7200;

export interface HeroElements {
  stage: HTMLElement;
  canvas: HTMLCanvasElement;
  poster: SVGSVGElement;
  buttons: HTMLButtonElement[];
  play: HTMLButtonElement;
  status: HTMLElement;
}

export interface HeroOptions extends HeroElements {
  /** What each area does, in the order of the buttons */
  effects: readonly string[];
  colors: () => { action: Rgb; second: Rgb; dark: boolean };
  /** Start on the running system, without the opening */
  settled: boolean;
  /** The opening finished, or the reader took over */
  onSettled: () => void;
}

export interface Hero {
  /** Redraw in the current theme's colours */
  tint: () => void;
  /** 0 at rest, 1 when the field has passed the reader */
  depth: (value: number) => void;
  destroy: () => void;
}

/** Renderers that draw on the processor, where this scene would stutter */
const SOFTWARE = /swiftshader|llvmpipe|software|basic render/i;

declare global {
  interface Window {
    /** Set before load to record the particle scene on a machine without a GPU */
    __allowSoftwareWebGL?: boolean;
  }
}

/** The context for the scene, or null where the still drawing is the better one */
function openContext(canvas: HTMLCanvasElement): WebGL2RenderingContext | null {
  const forced = Boolean(window.__allowSoftwareWebGL);
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    failIfMajorPerformanceCaveat: !forced,
    powerPreference: "low-power",
  });
  if (!gl || forced) return gl;
  // The caveat flag lets some software renderers through, so ask by name
  const debug = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = gl.getParameter(
    debug ? debug.UNMASKED_RENDERER_WEBGL : gl.RENDERER,
  );
  return SOFTWARE.test(String(renderer)) ? null : gl;
}

export function mountHero({
  stage,
  canvas,
  poster,
  buttons,
  play,
  status,
  effects,
  colors,
  settled,
  onSettled,
}: HeroOptions): Hero {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const compact = matchMedia("(max-width: 53.124rem)");
  const abort = new AbortController();
  const { signal } = abort;

  let field: Field | null = null;
  let visible = false;
  let loading = false;
  let blocked = constrained();
  let auto = !settled;
  let paused = false;
  let mask = FULL_SYSTEM;
  let step = -1;
  let time = 0;
  let progress = 1;
  let last = 0;
  let raf = 0;
  let depth = 0;
  let x = 0;
  let y = 0;
  let towardX = 0;
  let towardY = 0;

  const allowed = () => motion.matches && !blocked && !signal.aborted;
  const active = () => field && visible && !document.hidden && allowed();

  function finish() {
    if (!auto) return;
    auto = false;
    onSettled();
  }

  function controls() {
    buttons.forEach((button, i) => {
      button.setAttribute("aria-pressed", String(Boolean(mask & (1 << i))));
    });
    play.hidden = !field || !allowed();
    play.toggleAttribute("data-playing", auto && !paused);
    play.toggleAttribute("data-paused", auto && paused);
    play.textContent = auto ? (paused ? "Resume" : "Pause") : "Replay";
  }

  /** The SVG picture of the current state */
  function still() {
    delete stage.dataset.state;
    poster.innerHTML = posterSvg(mask);
    controls();
  }

  function draw() {
    if (!field || !active()) return;
    field.draw(progress, depth, x, y);
    stage.dataset.state = "live";
  }

  /** Put the opening at `ms` */
  function seek(ms: number, force = false) {
    if (!field) return;
    time = Math.min(DURATION, ms);
    const next = Math.max(
      0,
      Math.min(STEPS.length - 1, Math.floor((time - FIRST_STEP) / STEP) + 1),
    );
    if (force || next !== step) {
      if (!next) field.fill(0, true, true);
      else {
        if (!force && next === step + 1) field.interrupt(1);
        else field.fill(STEPS[next - 1], true);
        field.fill(STEPS[next]);
      }
      mask = STEPS[next];
      step = next;
      controls();
    }
    progress = next
      ? clamp((time - FIRST_STEP - STEP * (next - 1)) / MORPH)
      : clamp(time / GATHER);
    if (time === DURATION && auto) {
      finish();
      controls();
    }
  }

  function schedule() {
    if (!raf && active()) raf = requestAnimationFrame(tick);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
  }

  function tick(now: number) {
    raf = 0;
    if (!active()) return;
    // A long stall should not skip steps of the opening
    const dt = last ? Math.min(100, now - last) : 0;
    last = now;
    if (auto && !paused) seek(time + dt);
    if (!auto && progress < 1) progress = clamp(progress + dt / 670);
    const blend = 1 - Math.exp(-Math.max(8, dt) / 86);
    x += (towardX - x) * blend;
    y += (towardY - y) * blend;
    draw();
    const moving = auto ? !paused : progress < 1;
    if (moving || Math.abs(towardX - x) + Math.abs(towardY - y) > 0.001) {
      schedule();
    } else {
      last = 0;
    }
  }

  function resize() {
    if (!field || !stage.clientWidth) return;
    if (
      field.resize(stage.clientWidth, stage.clientHeight, compact.matches) &&
      !auto
    ) {
      field.fill(mask, true);
      progress = 1;
    } else if (auto) {
      seek(time, true);
    }
    field.tint(colors());
    draw();
  }

  function fallback() {
    blocked = true;
    stop();
    field?.dispose();
    field = null;
    if (auto) mask = FULL_SYSTEM;
    finish();
    still();
  }

  async function sync() {
    stop();
    if (!allowed()) {
      if (auto) mask = FULL_SYSTEM;
      finish();
      progress = 1;
      still();
      return;
    }
    if (!visible || document.hidden || loading) return;
    if (!field) {
      loading = true;
      try {
        const gl = openContext(canvas);
        if (!gl) return fallback();
        const { createField } = await import("./particles");
        if (!allowed()) return;
        field = createField(canvas, gl);
        resize();
        controls();
      } catch (error) {
        console.warn("Using the SVG drawing", error);
        fallback();
      } finally {
        loading = false;
      }
    } else {
      resize();
    }
    schedule();
  }

  buttons.forEach((button, i) => {
    button.addEventListener(
      "click",
      () => {
        finish();
        paused = false;
        status.setAttribute("aria-live", "polite");
        mask ^= 1 << i;
        // Only what changed, not every area that is on
        status.textContent =
          mask & (1 << i) ? effects[i] : `${button.textContent} off.`;
        if (!field || !allowed()) {
          still();
          return;
        }
        field.interrupt(progress);
        field.fill(mask);
        progress = 0;
        last = 0;
        controls();
        draw();
        schedule();
      },
      { signal },
    );
  });

  play.addEventListener(
    "click",
    () => {
      if (auto) {
        paused = !paused;
      } else {
        auto = true;
        paused = false;
        status.setAttribute("aria-live", "off");
        seek(0, true);
      }
      stop();
      controls();
      draw();
      schedule();
    },
    { signal },
  );

  window.addEventListener(
    "pointermove",
    (event) => {
      if (
        !active() ||
        !fine.matches ||
        compact.matches ||
        event.pointerType === "touch" ||
        paused
      ) {
        return;
      }
      towardX = (event.clientX / innerWidth) * 2 - 1;
      towardY = 1 - (event.clientY / innerHeight) * 2;
      schedule();
    },
    { signal, passive: true },
  );
  document.documentElement.addEventListener(
    "pointerleave",
    () => {
      towardX = 0;
      towardY = 0;
      schedule();
    },
    { signal },
  );
  document.addEventListener("visibilitychange", sync, { signal });
  motion.addEventListener("change", sync, { signal });
  canvas.addEventListener("webglcontextlost", fallback, { signal });

  const size = new ResizeObserver(resize);
  size.observe(stage);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });

  stage.dataset.mounted = "";
  // Ask before the opening takes the drawing away, so it never has to flash back
  if (allowed() && auto && !openContext(canvas)) blocked = true;
  if (allowed() && auto) {
    mask = 0;
    controls();
    stage.dataset.state = "opening";
  } else {
    finish();
    still();
  }

  // Wait for a quiet moment so the scene never competes with hydration
  const start = () => {
    if (!signal.aborted) intersection.observe(stage);
  };
  const idle = window.requestIdleCallback
    ? window.requestIdleCallback(start, { timeout: 1000 })
    : window.setTimeout(start, 0);

  return {
    tint() {
      field?.tint(colors());
      draw();
    },
    depth(value) {
      if (value === depth) return;
      depth = value;
      schedule();
    },
    destroy() {
      abort.abort();
      stop();
      size.disconnect();
      intersection.disconnect();
      field?.dispose();
      field = null;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else clearTimeout(idle);
      delete stage.dataset.state;
    },
  };
}
