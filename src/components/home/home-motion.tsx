"use client";

import { useLayoutEffect } from "react";
import { oklchToRgb } from "@/lib/color";
import { mountHero } from "@/lib/motion/hero";
import { mediaTrack } from "@/lib/motion/project-media";
import { mountScroll } from "@/lib/motion/scroll";
import { timelineTrack } from "@/lib/motion/timeline";

/** The opening plays once per visit, not on every return to the home page */
let opened = false;

/**
 * Attaches the home page's motion to its server-rendered markup: the hero
 * drawing, scroll depth, project media and the Experience line. Renders
 * nothing, and the page is complete without it.
 */
export function HomeMotion({ effects }: { effects: readonly string[] }) {
  useLayoutEffect(() => {
    const one = <T extends Element>(selector: string) =>
      document.querySelector(selector) as T;
    const all = <T extends Element>(selector: string) => [
      ...document.querySelectorAll<T & HTMLElement>(selector),
    ];
    const root = document.documentElement;
    const stage = one<HTMLElement>("[data-hero-stage]");

    const hero = mountHero({
      stage,
      canvas: one<HTMLCanvasElement>("[data-hero-canvas]"),
      poster: one<SVGSVGElement>("[data-hero-poster]"),
      buttons: all<HTMLButtonElement>("[data-area]"),
      play: one<HTMLButtonElement>("[data-hero-play]"),
      status: one<HTMLElement>("[data-hero-status]"),
      effects,
      colors: () => {
        const style = getComputedStyle(root);
        return {
          action: oklchToRgb(style.getPropertyValue("--action")),
          second: oklchToRgb(style.getPropertyValue("--second")),
          dark: root.classList.contains("dark"),
        };
      },
      settled: opened,
      onSettled: () => {
        opened = true;
      },
    });

    const theme = new MutationObserver(hero.tint);
    theme.observe(root, { attributeFilter: ["class"] });

    const scroll = mountScroll({
      container: one<HTMLElement>("[data-home]"),
      stage,
      hero,
      tracks: [
        mediaTrack({
          settle: all<HTMLElement>('[data-motion="settle"]'),
          chart: document.querySelector<HTMLElement>('[data-motion="chart"]'),
          rise: all<HTMLElement>('[data-motion="rise"]'),
        }),
        timelineTrack({
          line: one<HTMLElement>("[data-timeline-line]"),
          logos: all<HTMLElement>("[data-timeline] .logo-tile"),
        }),
      ],
    });

    return () => {
      theme.disconnect();
      scroll.destroy();
      hero.destroy();
    };
  }, [effects]);

  return null;
}
