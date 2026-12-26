/**
 * The hero drawing: requests on their way through a running system.
 *
 * A run is a chain of cubic curves. The still SVG writes them out as path
 * data and the live canvas samples the same curves, so the two always match.
 *
 * Units: the drawing is 1200 long and 480 high. x is measured from the
 * portrait and y from the middle line. It starts as one line (the demo), then
 * passes six parts of equal width.
 */
export const LENGTH = 1200;
export const HEIGHT = 480;
export const DEMO = 90;
export const PART = (LENGTH - DEMO) / 6;
/** Lines carry on past the last part, so wide screens stay full. */
export const BLEED = 700;

export const ROUTES = 3;

/** Requests in the hero. The still and the live canvas draw the same ones. */
export const RUNS = 96;

type Point = [x: number, y: number];
type Cubic = [Point, Point, Point, Point];

export interface Run {
  /** 0, 1 or 2: the route it took. Sets the hue. */
  route: number;
  curves: Cubic[];
  /** True when security stopped it at the wall. */
  stopped: boolean;
}

const from = (part: number) => DEMO + PART * part;

/** Loop sizes in the last part. */
const LOOPS = 6;

/** Where things stand, in drawing units. The marks and the runs share these. */
export const PLAN = {
  nodes: { x: from(0) + 124, y: 142, size: 44 },
  wall: { x: from(2) + 96, gap: 28, edge: 226 },
  rows: {
    count: 15,
    spread: 216,
    checks: [86, 122, 158].map((x) => from(3) + x),
  },
  gate: { x: from(4) + 122, gap: 24, edge: 150 },
} as const;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Stable seed for a string, so each post gets its own drawing. */
export function seedFrom(text: string): number {
  let hash = 2166136261;
  for (const char of text) {
    hash = Math.imul(hash ^ (char.codePointAt(0) ?? 0), 16777619);
  }
  return hash >>> 0;
}

/** Draws one run, always leaving and arriving level unless told otherwise. */
class Pen {
  readonly curves: Cubic[] = [];
  constructor(private at: Point) {}

  /** Ease across to a new height. */
  glide(x: number, y: number, bend = 0.5) {
    const [x0, y0] = this.at;
    const reach = (x - x0) * bend;
    this.curve([x0 + reach, y0], [x - reach, y], [x, y]);
  }

  curve(a: Point, b: Point, end: Point) {
    this.curves.push([this.at, a, b, end]);
    this.at = end;
  }

  /** Full turns that touch the middle line, moving along by `drift`. */
  coil(radius: number, turns: number, drift: number) {
    const [x0, y0] = this.at;
    const steps = turns * 4;
    const point = (i: number): Point => {
      const angle = (i / steps) * turns * 2 * Math.PI;
      return [
        x0 + (drift * i) / steps + Math.abs(radius) * Math.sin(angle),
        y0 + radius * (1 - Math.cos(angle)),
      ];
    };
    const slope = (i: number): Point => {
      const angle = (i / steps) * turns * 2 * Math.PI;
      const k = (Math.PI * 2 * turns) / steps / 3;
      return [
        drift / steps / 3 + Math.abs(radius) * Math.cos(angle) * k,
        radius * Math.sin(angle) * k,
      ];
    };
    for (let i = 0; i < steps; i++) {
      const [a, b] = [point(i), point(i + 1)];
      const [u, v] = [slope(i), slope(i + 1)];
      this.curve([a[0] + u[0], a[1] + u[1]], [b[0] - v[0], b[1] - v[1]], b);
    }
  }
}

export function makeRuns(count: number, seed: number): Run[] {
  const random = mulberry32(seed);
  /** Shuffled order. Rows and loops alternate the three routes. */
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  return Array.from({ length: count }, (_, i): Run => {
    const rank = (i + 0.5) / count;
    const route = Math.min(ROUTES - 1, Math.floor(rank * ROUTES));
    const within = (rank * ROUTES - route - 0.5) * 2;
    const jitter = random() * 2 - 1;
    const pen = new Pen([0, 0]);

    // Architecture: three routes
    pen.glide(DEMO * 0.8, 0);
    pen.glide(PLAN.nodes.x - 40, (route - 1) * PLAN.nodes.y + within * 12);
    pen.glide(from(1) + 6, (route - 1) * PLAN.nodes.y + within * 15);

    // Scalability: the same routes carry many more
    const lane = (rank - 0.5) * 2 * 224;
    pen.glide(from(1) + 84, lane);
    pen.glide(from(2) + 14, lane);

    // Security: one gate in the wall
    const { wall, rows, gate } = PLAN;
    if (random() < 0.2 && Math.abs(lane) > wall.gap + 10) {
      pen.glide(wall.x - 5, lane * 0.94 + jitter * 3);
      return { route, curves: pen.curves, stopped: true };
    }
    pen.glide(wall.x, within * 9 + (route - 1) * 10, 0.55);

    // Governance: rows, marked at each checkpoint
    const row = (order[i] % (rows.count / ROUTES)) * ROUTES + route;
    const level = ((row + 0.5) / rows.count - 0.5) * 2 * rows.spread;
    const y = level + jitter * 1.6;
    pen.glide(rows.checks[0] - 10, y, 0.45);
    pen.glide(from(4) + 4, y);

    // Evals: miss the gate, go back round, pass the second time
    const side = Math.sign(level) || (jitter < 0 ? -1 : 1);
    const pass = jitter * 12;
    if (random() < 0.3 && Math.abs(level) > 20) {
      const hit = side * (gate.gap + 14 + random() * 72);
      const reach = side * (gate.edge + 18 + random() * 40);
      const back = gate.x - 66 - random() * 26;
      pen.glide(gate.x - 8, hit);
      const top = (gate.x + back) / 2;
      pen.curve([gate.x + 14, hit], [gate.x + 10, reach], [top, reach]);
      pen.curve(
        [back - 24, reach],
        [back - 26, side * 40],
        [back + 12, side * 18],
      );
      pen.curve([back + 34, side * 7], [gate.x - 30, pass], [gate.x, pass]);
    } else {
      pen.glide(gate.x, pass, 0.6);
    }

    // Harness engineering: go round before leaving
    pen.glide(from(5) + 34, 0);
    const up = order[i] % 2 ? 1 : -1;
    const ring = ((order[i] >> 1) % (LOOPS / ROUTES)) * ROUTES + route + 1;
    pen.coil(up * ((94 * ring) / LOOPS + jitter * 0.9), 2, 74);

    // Out
    const out = (random() * 2 - 1) * 200;
    pen.glide(LENGTH + 130, out, 0.5);
    pen.glide(LENGTH + BLEED, out * 1.1);
    return { route, curves: pen.curves, stopped: false };
  });
}

/** Where each stopped run ends, for the dots at the wall. */
export const stops = (runs: Run[]) =>
  runs
    .filter((run) => run.stopped)
    .map((run) => ({
      route: run.route,
      at: run.curves[run.curves.length - 1][3],
    }));

const round = (n: number) => Math.round(n * 10) / 10;

/** Path data for each route, in relative units to keep the HTML small. */
export function routePaths(runs: Run[]): string[] {
  const paths = Array.from({ length: ROUTES }, () => "");
  for (const { route, curves } of runs) {
    let at: Point = [round(curves[0][0][0]), round(curves[0][0][1])];
    let d = `M${at.join(" ")}c`;
    const parts: number[] = [];
    for (const [, a, b, end] of curves) {
      const to: Point = [round(end[0]), round(end[1])];
      for (const [x, y] of [a, b, to]) {
        parts.push(round(x - at[0]), round(y - at[1]));
      }
      at = to;
    }
    d += parts
      .map((n, i) => (i > 0 && n >= 0 ? ` ${n}` : `${n}`))
      .join("")
      .replace(/(^|[ -])0\./g, "$1.");
    paths[route] += d;
  }
  return paths;
}

/**
 * Points at even spacing along each run, as x, y pairs. Runs that stop early
 * repeat their last point.
 */
export function sampleRuns(runs: Run[], samples: number) {
  const points = new Float32Array(runs.length * samples * 4);
  const lengths = new Float32Array(runs.length);
  runs.forEach((run, r) => {
    const line: Point[] = [];
    for (const [p, a, b, q] of run.curves) {
      for (let i = line.length ? 1 : 0; i <= 14; i++) {
        const t = i / 14;
        const m = 1 - t;
        const w = [m * m * m, 3 * m * m * t, 3 * m * t * t, t * t * t];
        line.push([
          p[0] * w[0] + a[0] * w[1] + b[0] * w[2] + q[0] * w[3],
          p[1] * w[0] + a[1] * w[1] + b[1] * w[2] + q[1] * w[3],
        ]);
      }
    }
    const along = [0];
    for (let i = 1; i < line.length; i++) {
      const step = Math.hypot(
        line[i][0] - line[i - 1][0],
        line[i][1] - line[i - 1][1],
      );
      along.push(along[i - 1] + step);
    }
    const total = along[along.length - 1];
    lengths[r] = total;
    let k = 1;
    for (let s = 0; s < samples; s++) {
      const want = (total * s) / (samples - 1);
      while (k < along.length - 1 && along[k] < want) k++;
      const span = along[k] - along[k - 1] || 1;
      const t = Math.min(1, Math.max(0, (want - along[k - 1]) / span));
      const at = (r * samples + s) * 4;
      points[at] = line[k - 1][0] + (line[k][0] - line[k - 1][0]) * t;
      points[at + 1] = line[k - 1][1] + (line[k][1] - line[k - 1][1]) * t;
    }
  });
  return { points, lengths };
}
