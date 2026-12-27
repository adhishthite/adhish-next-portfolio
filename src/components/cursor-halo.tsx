"use client";

import { useEffect, useRef } from "react";

const IDLE_MS = 120;
const FADE_IN_MS = 150;
const FADE_OUT_MS = 600;
/** The glow trails the pointer by at most this many pixels. */
const MAX_LAG = 22;
/** Ignore hand tremor. */
const MIN_MOVE = 6;

/**
 * A soft honey glow under the paper grain that follows a moving mouse and
 * fades once it stops. No frames are requested while it is invisible.
 */
export function CursorHalo() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const halo = ref.current;
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!halo) return;

    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let opacity = 0;
    let movedAt = 0;
    let lastFrame = 0;
    let frame = 0;
    let started = false;

    const tick = (now: number) => {
      const dt = lastFrame ? Math.min(50, now - lastFrame) : 16;
      lastFrame = now;

      const ease = 1 - Math.exp(-dt / 48);
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      const lag = Math.hypot(x - targetX, y - targetY);
      if (lag > MAX_LAG) {
        x = targetX + ((x - targetX) / lag) * MAX_LAG;
        y = targetY + ((y - targetY) / lag) * MAX_LAG;
      }

      const idle = now - movedAt >= IDLE_MS;
      opacity = idle
        ? Math.max(0, opacity - dt / FADE_OUT_MS)
        : Math.min(1, opacity + dt / FADE_IN_MS);
      halo.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      halo.style.opacity = opacity.toFixed(3);

      if (idle && opacity === 0) {
        frame = 0;
        lastFrame = 0;
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !allowed.matches) return;
      if (
        started &&
        Math.hypot(event.clientX - targetX, event.clientY - targetY) < MIN_MOVE
      ) {
        return;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      // After a rest, start where the pointer is instead of sweeping across
      if (!started || opacity === 0) {
        x = targetX;
        y = targetY;
        started = true;
        halo.dataset.on = "";
      }
      movedAt = performance.now();
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const hide = () => {
      movedAt = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("keydown", hide);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("keydown", hide);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} aria-hidden className="cursor-halo" />;
}
