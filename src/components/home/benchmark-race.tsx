"use client";

import { useEffect, useRef } from "react";

/**
 * ocloc's own benchmark, replayed at the speed it was measured: 5-round
 * medians for torvalds/linux on the 8-vCPU Linux machine.
 */
const RESULTS = [
  { name: "ocloc 2.1.0", ms: 236, shown: "236 ms" },
  { name: "scc 4.1.0", ms: 824, shown: "824 ms" },
  { name: "tokei 15.0.0", ms: 1080, shown: "1.08 s" },
];
const LONGEST = 1080;

export function BenchmarkRace() {
  const ref = useRef<HTMLElement>(null);

  const run = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current?.querySelectorAll<HTMLElement>(".bar").forEach((bar, i) => {
      for (const animation of bar.getAnimations()) animation.cancel();
      bar.animate([{ transform: "scaleX(0)" }, { transform: "none" }], {
        duration: RESULTS[i].ms,
        delay: 150,
        fill: "backwards",
      });
    });
  };

  // Once, when most of it is on screen
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.8 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={ref} className="race">
      <figcaption>
        Time to count the Linux kernel, about 85,300 files, on an 8-vCPU Linux
        machine
      </figcaption>
      <dl>
        {RESULTS.map(({ name, ms, shown }) => (
          <div
            key={name}
            style={{ "--share": ms / LONGEST } as React.CSSProperties}
          >
            <dt>{name}</dt>
            <dd>
              <span className="bar" />
              <span className="time">{shown}</span>
            </dd>
          </div>
        ))}
      </dl>
      <button type="button" className="button" onClick={run}>
        Run it again
      </button>
    </figure>
  );
}
