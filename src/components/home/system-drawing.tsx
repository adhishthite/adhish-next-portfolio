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
    <svg className="system-lines" viewBox={BOX} aria-hidden="true">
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

/** What the requests run into. Always SVG, so it stays sharp over the canvas. */
export function SystemMarks() {
  const { nodes, wall, rows, gate } = PLAN;
  const bars = [
    { x: wall.x, inner: wall.gap, outer: wall.edge },
    { x: gate.x, inner: gate.gap, outer: gate.edge },
  ].flatMap(({ x, inner, outer }) =>
    [-1, 1].map((side) => `M${x} ${side * inner}V${side * outer}`),
  );
  return (
    <svg className="system-marks" viewBox={BOX} aria-hidden="true">
      <path className="bars" d={bars.join("")} />
      {[-1, 0, 1].map((side) => (
        <rect
          key={side}
          className="node"
          x={nodes.x - nodes.size / 2}
          y={side * nodes.y - nodes.size / 2}
          width={nodes.size}
          height={nodes.size}
          rx={7}
        />
      ))}
      <path
        className="checks"
        d={rows.checks
          .flatMap((x) =>
            Array.from({ length: rows.count }, (_, i) => {
              const y = ((i + 0.5) / rows.count - 0.5) * 2 * rows.spread;
              return `M${x} ${Math.round(y * 10) / 10}h0`;
            }),
          )
          .join("")}
      />
    </svg>
  );
}
