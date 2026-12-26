/**
 * One passive scroll listener and one batched update per frame. Layout is read
 * on resize only and cached; scrolling only writes transforms and opacity.
 */
import type Lenis from "lenis";
import { constrained } from "./device";
import type { Hero } from "./hero";

export interface Track {
  measure: () => void;
  update: (
    y: number,
    viewport: number,
    still: boolean,
    compact: boolean,
  ) => void;
  destroy: () => void;
}

export function mountScroll({
  container,
  stage,
  hero,
  tracks,
}: {
  container: HTMLElement;
  stage: HTMLElement;
  hero: Hero;
  tracks: Track[];
}) {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const fine = matchMedia("(pointer: fine)");
  const compact = matchMedia("(max-width: 53.124rem)");
  const abort = new AbortController();
  const { signal } = abort;
  let engine: Lenis | null = null;
  let loading = false;
  let smoothing = 0;
  let clock = 0;
  let last = 0;
  let frame = 0;
  let viewport = innerHeight;
  let origin = 0;

  const still = () => !motion.matches || constrained();

  function render() {
    frame = 0;
    const y = scrollY;
    const small = compact.matches;
    const off = still();
    const travelled = off
      ? 0
      : Math.max(0, Math.min(1, (y - origin) / (small ? 370 : 395)));
    const depth = small ? travelled * 0.22 : travelled;
    hero.depth(depth);
    stage.style.transform = depth
      ? `perspective(1050px) translateZ(${depth * 150}px) rotateY(${-5 * depth}deg)`
      : "";
    for (const track of tracks) track.update(y, viewport, off, small);
  }

  function queue() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function measure() {
    if (!container.offsetWidth) return;
    viewport = innerHeight;
    // On phones the drawing sits below the text, so depth starts as it arrives
    origin = compact.matches
      ? Math.max(
          0,
          scrollY +
            stage.getBoundingClientRect().bottom -
            stage.offsetHeight -
            120,
        )
      : 0;
    for (const track of tracks) track.measure();
    queue();
  }

  /*
   * Lenis needs a frame loop only while it is easing. It runs on its own clock
   * so that a pause between scrolls is not counted as animation time.
   */
  function ease(now: number) {
    clock += last ? Math.min(now - last, 64) : 16;
    last = now;
    engine?.raf(clock);
    if (engine?.isScrolling === "smooth") {
      smoothing = requestAnimationFrame(ease);
    } else {
      smoothing = 0;
      last = 0;
    }
  }

  function wake() {
    if (engine && !smoothing) smoothing = requestAnimationFrame(ease);
  }

  function release() {
    cancelAnimationFrame(smoothing);
    smoothing = 0;
    last = 0;
    engine?.destroy();
    engine = null;
  }

  const canSmooth = () => fine.matches && !still() && !signal.aborted;

  async function configure() {
    queue();
    if (!canSmooth()) {
      release();
      return;
    }
    if (loading || engine) return;
    loading = true;
    try {
      const { default: Smooth } = await import("lenis");
      if (canSmooth()) {
        engine = new Smooth({
          lerp: 0.115,
          syncTouch: false,
          anchors: true,
        });
        engine.on("virtual-scroll", wake);
      }
    } catch {
      // Native scrolling stays if the library is unavailable
    } finally {
      loading = false;
    }
  }

  const size = new ResizeObserver(measure);
  size.observe(container);
  window.addEventListener("resize", measure, { signal });
  window.addEventListener("scroll", queue, { passive: true, signal });
  // In-page links start an eased scroll without a wheel event
  window.addEventListener("click", wake, { signal });
  motion.addEventListener("change", configure, { signal });
  fine.addEventListener("change", configure, { signal });
  measure();
  configure();

  return {
    destroy() {
      abort.abort();
      release();
      cancelAnimationFrame(frame);
      size.disconnect();
      stage.style.transform = "";
      for (const track of tracks) track.destroy();
    },
  };
}
