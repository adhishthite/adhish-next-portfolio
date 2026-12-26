import type { CSSProperties } from "react";
import {
  BLEED,
  HEIGHT,
  LENGTH,
  makeRuns,
  PLAN,
  routePaths,
  RUNS,
  stops,
} from "@/lib/runs";

export const SYSTEM_SEED = 7;

const BOX = `0 ${-HEIGHT / 2} ${LENGTH + BLEED} ${HEIGHT}`;

/** The requests, one path per route. They fade once the canvas takes over. */
export function SystemLines() {
  const runs = makeRuns(RUNS, SYSTEM_SEED);
  return (
    <svg
      className="system-lines"
      viewBox={BOX}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {routePaths(runs).map((d, route) => (
        <path key={route} className={`route-${route + 1}`} d={d} />
      ))}
      {stops(runs).map(({ route, at: [x, y] }) => (
        <path
          key={y}
          className={`stop route-${route + 1}`}
          d={`M${x} ${y.toFixed(1)}h0`}
        />
      ))}
    </svg>
  );
}

/**
 * What the requests run into. Always SVG, so it stays sharp over the canvas.
 * `--part` is the area each mark belongs to: it forms when the lines get there.
 */
export function SystemMarks() {
  const { nodes, wall, rows, gate } = PLAN;
  const bars = [
    { part: 2, x: wall.x, inner: wall.gap, outer: wall.edge },
    { part: 4, x: gate.x, inner: gate.gap, outer: gate.edge },
  ].flatMap(({ part, x, inner, outer }) =>
    [-1, 1].map((side) => ({
      part,
      d: `M${x} ${side * inner}V${side * outer}`,
    })),
  );
  const part = (n: number) => ({ "--part": n }) as CSSProperties;
  return (
    <svg
      className="system-marks"
      viewBox={BOX}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {bars.map(({ part: n, d }) => (
        <path key={d} className="mark bar" style={part(n)} d={d} />
      ))}
      {[-1, 0, 1].map((side) => (
        <rect
          key={side}
          className="mark node"
          style={part(0)}
          x={nodes.x - nodes.size / 2}
          y={side * nodes.y - nodes.size / 2}
          width={nodes.size}
          height={nodes.size}
          rx={10}
        />
      ))}
      {rows.checks.map((x, column) => (
        <path
          key={x}
          className="mark check"
          style={part(3 + column * 0.22)}
          d={Array.from({ length: rows.count }, (_, i) => {
            const y = ((i + 0.5) / rows.count - 0.5) * 2 * rows.spread;
            return `M${x} ${Math.round(y * 10) / 10}h0`;
          }).join("")}
        />
      ))}
    </svg>
  );
}
