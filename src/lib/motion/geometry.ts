/**
 * Geometry of the hero drawing: a stream of simulated requests with one loop
 * per area that is switched on. The same forms feed the static SVG (server,
 * reduced motion, no JS, share card) and the particle scene.
 *
 * `mask` is a bit mask in the order of DATA.areas. Coordinates live in an
 * 820 × 500 box that the drawing stretches to fill.
 */

export const VIEW_BOX = "0 0 820 500";
export const FULL_SYSTEM = 0b111111;

/** 0 is the action accent, 1 the second accent */
type Tone = 0 | 1;
/** 4 splits the strands of the stream between the two accents */
type Ink = Tone | 4;

/** x, y, depth, tone, diameter, opacity, branch, distance along the strand */
export type FieldPoint = [
  number,
  number,
  number,
  Tone,
  number,
  number,
  number,
  number,
];

/** x, y, depth, size factor, opacity factor */
type Sample = [number, number, number?, number?, number?];
type Pen = (t: number, v: number) => Sample;
type Point = [number, number];

const { PI, sin, cos } = Math;
const TAU = PI * 2;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Where a strand goes: point by point for the particles, or SVG lines. */
interface Target {
  /** Row and column spacing relative to the densest field */
  rows: number;
  columns: number;
  strand: (
    pen: Pen,
    row: number,
    columns: number,
    rows: number,
    tone: Tone,
    size: number,
    alpha: number,
    group: number,
  ) => void;
}

function build(mask: number, target: Target, spread: number): void {
  let seed = 11;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  let group = 0;

  function surface(
    n: number,
    m: number,
    at: Pen,
    ink: Ink = 0,
    size = 3.2,
    alpha = 1,
  ) {
    const rows = Math.max(1, Math.round(n / target.rows));
    const columns = Math.max(2, Math.round(m / target.columns));
    for (let i = 0; i < rows; i++) {
      const v = rows === 1 ? 0.5 : i / (rows - 1);
      const tone: Tone = ink === 4 ? (v > 0.74 ? 1 : 0) : ink;
      target.strand(
        (t) => at(t, v),
        i,
        columns,
        rows,
        tone,
        size,
        alpha,
        group,
      );
    }
  }

  function line(a: Point, b: Point, tone: Tone, width: number) {
    surface(
      1,
      Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.2,
      (t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), 5],
      tone,
      width,
    );
  }

  /** The symbol of each branch lives in the same point field as the branch. */
  function symbol(area: number, x: number, y: number, tone: Tone) {
    const path = (...points: Point[]) => {
      for (let i = 1; i < points.length; i++) {
        const [a, b] = [points[i - 1], points[i]];
        line([x + a[0], y + a[1]], [x + b[0], y + b[1]], tone, 5.6);
      }
    };
    const circle = (a: number, b: number, r: number) =>
      surface(
        1,
        Math.max(24, r * 2.8),
        (t) => [x + a + r * cos(t * TAU), y + b + r * sin(t * TAU), 12],
        tone,
        5,
      );

    if (area === 0) {
      circle(-21, 0, 7);
      circle(20, -20, 7);
      circle(20, 20, 7);
      path([-14, 0], [-5, 0], [7, -20], [13, -20]);
      path([-5, 0], [7, 20], [13, 20]);
    } else if (area === 1) {
      for (let j = -1; j <= 1; j++) {
        const dy = j * 18;
        path([-23, dy], [21, dy]);
        path([14, dy - 6], [21, dy], [14, dy + 6]);
      }
    } else if (area === 2) {
      path(
        [0, -27],
        [-21, -17],
        [-19, 7],
        [-14, 16],
        [0, 27],
        [14, 16],
        [19, 7],
        [21, -17],
        [0, -27],
      );
      path([-8, -1], [-2, 6], [9, -7]);
    } else if (area === 3) {
      path([-19, -25], [18, -25], [18, 25], [-19, 25], [-19, -25]);
      for (let j = -1; j <= 1; j++) {
        path([-8, j * 11], [j === 1 ? 2 : 8, j * 11]);
      }
    } else if (area === 4) {
      circle(-4, -4, 19);
      path([10, 10], [25, 25]);
      path([-13, -4], [-7, 2], [5, -10]);
    } else {
      path([-15, -13], [-28, 0], [-15, 13]);
      path([15, -13], [28, 0], [15, 13]);
      path([6, -22], [-6, 22]);
    }
  }

  const active = (i: number) => Boolean(mask & (1 << i));

  /* The request stream. Architecture splits it, scalability doubles it. */
  const lanes = (active(0) ? 3 : 1) * (active(1) ? 2 : 1);
  for (let i = 0; i < lanes; i++) {
    const offset = lanes === 1 ? 0 : (i / (lanes - 1)) * 2 - 1;
    surface(
      (lanes === 1 ? 72 : 66) / lanes,
      252,
      (t, v) => {
        const phase = t * 10 + v * 1.3 + i * 0.52;
        const b = 2 * v - 1;
        const h = lanes === 1 ? (mask ? 46 : 92) : 65 / lanes;
        const depth = h * b * sin(phase);
        const fan = spread * Math.max(0, 1 - t * 7);
        const y =
          250 +
          (!mask ? 90 : 22) * sin(t * TAU + 0.2) +
          offset * 55 * sin(PI * t * 3 + 0.4) +
          h * b * (0.6 + 0.51 * cos(phase)) +
          depth * 0.32;
        return [
          t * 860 + depth * 0.3 + fan * (random() - 0.5),
          y + fan * (random() - 0.5),
          depth,
          1 + 0.12 * sin(phase),
          Math.min(1, t * 7, Math.max(0, (0.96 - t) * 14)),
        ];
      },
      lanes === 1 ? 4 : ((i % 2) as Tone),
      3.25,
      0.98,
    );
  }

  /* One loop per area: three above the stream, three below. */
  for (let i = 0; i < 6; i++) {
    if (!active(i)) continue;
    group = i + 1;
    const side = i < 3 ? -1 : 1;
    const tone: Tone = i < 3 ? 0 : 1;
    const x = 124 + 219 * (i % 3) + (i < 3 ? 0 : 80);
    const y = 250 + side * 141;
    surface(
      15,
      189,
      (t, v) => {
        const a = (t - 0.5) * TAU;
        const band = (v - 0.5) * 27;
        const rx = 66 + band * 1.3;
        const ry = 71 + band * 0.88;
        const tail = Math.abs(2 * t - 1) ** 5;
        const dx = rx * sin(a) + tail * (t - 0.5) * 159;
        const trace = 250 + 22 * sin(((x + dx) / 860) * TAU + 0.2);
        return [
          x + dx,
          lerp(y + side * ry * cos(a) + 0.27 * dx, trace, tail),
          band * 2 + 40 * sin(a),
          0.9,
          1 - 0.69 * tail,
        ];
      },
      tone,
      2.85,
    );
    symbol(i, x, y, tone);
  }
}

/**
 * The drawing as SVG polylines, classed t0 (action) and t1 (second) so the
 * stylesheet or the share card gives them their colour.
 */
export function posterSvg(mask: number): string {
  const out: string[] = [];
  build(
    mask,
    {
      rows: 2,
      columns: 3,
      strand: (pen, _row, columns, rows, tone, size, alpha) => {
        let points = "";
        for (let j = 0; j < columns; j++) {
          const [x, y] = pen(j / (columns - 1), 0);
          points += `${Math.round(x)},${Math.round(y)} `;
        }
        out.push(
          `<polyline class="t${tone}" stroke-width="${rows === 1 ? Math.min(4, size) : 1.75}" opacity="${rows === 1 ? alpha : +(alpha * 0.72).toFixed(3)}" points="${points.trimEnd()}"/>`,
        );
      },
    },
    0,
  );
  return out.join("");
}

/** The same forms as points; fewer of them on phones. */
export function fieldPoints(mask: number, phone: boolean): FieldPoint[] {
  const out: FieldPoint[] = [];
  const step = phone ? 1.55 : 1;
  build(
    mask,
    {
      rows: step,
      columns: step,
      strand: (pen, _row, columns, _rows, tone, size, alpha, group) => {
        for (let j = 0; j < columns; j++) {
          const t = j / (columns - 1);
          const [x, y, z = 0, k = 1, a = 1] = pen(t, 0);
          out.push([x, y, z, tone, size * k, alpha * a, group, t]);
        }
      },
    },
    90,
  );
  return out;
}

/**
 * Loose points for the opening, drawn as round-capped path dots so they can be
 * in the server HTML at little cost.
 */
export function dustSvg(count = 1050): string {
  let seed = 19;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return seed;
  };
  const dots = ["", ""];
  for (let i = 0; i < count; i++) {
    dots[i % 4 ? 0 : 1] += `M${next() % 820} ${30 + (next() % 440)}h0`;
  }
  return dots.map((d, tone) => `<path class="t${tone}" d="${d}"/>`).join("");
}
