/**
 * Geometry of the hero drawing: one simulated request flow, reshaped by the
 * areas that are switched on. `state` is a bit mask in the order of
 * DATA.areas. Coordinates live in an 820 × 500 box.
 *
 * Returns SVG polylines. They are styled by the .system classes in
 * hero.css, so the drawing follows the theme without any colour here.
 */

export const VIEW_BOX = "0 0 820 500";
export const FULL_SYSTEM = 0b111111;

type Point = [x: number, y: number];
type Tone = 0 | 1 | 2;
/** 4 splits the rows of a surface between the two accents */
type Ink = Tone | 4;

const { PI, sin, cos } = Math;

export function drawSystem(state: number): string {
  const out: string[] = [];
  let seed = 11;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  function surface(
    rows: number,
    columns: number,
    at: (t: number, v: number) => Point,
    ink: Ink = 0,
    width = 3.2,
    alpha = 1,
  ) {
    const count = Math.max(1, Math.round(rows / 2));
    const steps = Math.max(2, Math.round(columns / 3));
    for (let i = 0; i < count; i++) {
      const v = count === 1 ? 0.5 : i / (count - 1);
      const tone: Tone = ink === 4 ? (v > 0.74 ? 1 : 0) : ink;
      let points = "";
      for (let j = 0; j < steps; j++) {
        const [x, y] = at(j / (steps - 1), v);
        points += `${Math.round(x)},${Math.round(y)} `;
      }
      out.push(
        count === 1
          ? `<polyline class="t${tone} line" stroke-width="${Math.min(4, width)}" opacity="${alpha}" points="${points.trimEnd()}"/>`
          : `<polyline class="t${tone}" opacity="${+(alpha * 0.72).toFixed(3)}" points="${points.trimEnd()}"/>`,
      );
    }
  }

  function line(a: Point, b: Point, tone: Tone = 0, width = 3.6, alpha = 1) {
    surface(
      1,
      Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.2,
      (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
      tone,
      width,
      alpha,
    );
  }

  function poly(points: Point[], tone: Tone, width: number) {
    for (let i = 1; i < points.length; i++) {
      line(points[i - 1], points[i], tone, width);
    }
  }

  function ring(
    x: number,
    y: number,
    rx: number,
    ry: number,
    tone: Tone,
    width = 3.5,
    alpha = 1,
  ) {
    surface(
      1,
      Math.max(24, (rx + ry) * 1.4),
      (t) => [x + rx * cos(t * 2 * PI), y + ry * sin(t * 2 * PI)],
      tone,
      width,
      alpha,
    );
  }

  const split = state & 1;
  const scale = state & 2;
  const secure = state & 4;
  const log = state & 8;
  const check = state & 16;
  const tools = state & 32;

  const lanes = (split ? 3 : 1) * (scale ? 2 : 1);
  const top = tools ? 110 : 0;
  const bottom = check || log || secure ? 132 : 0;
  const middle = (500 + top - bottom) / 2;
  const extent = (500 - top - bottom) * 0.345;
  const center = (t: number) =>
    middle + extent * (lanes === 1 ? 0.55 : 0.15) * sin(PI * (t * 2.1 + 0.12));
  const gate = (t: number) => Math.max(0, sin((PI * (t - 0.13)) / 0.78)) ** 1.7;

  const rowCount = scale ? 108 : 72;
  for (let i = 0; i < lanes; i++) {
    const offset = lanes > 1 ? (i / (lanes - 1)) * 2 - 1 : 0;
    const height = lanes > 1 ? extent / (lanes * 1.06) : extent * 0.56;
    surface(
      rowCount / lanes,
      247,
      (t, v) => {
        const u = t * 1.055;
        const phase = u * 9.1 - 1.3 + v * 1.54 + i * 0.68;
        const b = 2 * v - 1;
        const depth = height * b * sin(phase);
        const fan = Math.max(0, 0.19 - u) * 82;
        const y =
          center(u) +
          offset * extent * gate(u) +
          b * height * (0.53 + 0.52 * cos(phase)) +
          depth * 0.32;
        return [
          u * 820 + depth * 0.35 + fan * (random() - 0.5),
          y + fan * (random() - 0.5),
        ];
      },
      lanes > 1 ? (i % 2 ? 1 : 0) : 4,
      scale ? 3.12 : 3.27,
      0.97,
    );
  }

  if (secure) {
    const x = 188;
    const y = center(x / 820);
    for (let i = 0; i < 4; i++) ring(x + i * 4, y, 30, 85, 0, 3, 0.72);
    surface(
      8,
      102,
      (t, v) => [
        x - 136 * (1 - cos(PI * t)) * 0.5,
        y + 139 * t + v * 24 * sin(PI * t),
      ],
      1,
      3.9,
    );
    poly(
      [
        [78, y + 119],
        [49, y + 141],
        [83, y + 150],
      ],
      1,
      6,
    );
    poly(
      [
        [169, y - 115],
        [188, y - 124],
        [207, y - 115],
        [205, y - 89],
        [188, y - 78],
        [171, y - 89],
        [169, y - 115],
      ],
      0,
      4,
    );
  }

  if (log) {
    const y = check ? 427 : 365;
    for (let i = 0; i < 8; i++) {
      const x = 245 + i * 47;
      line([x, y - 29], [x, y - 9], 1, 2.3, 0.63);
      for (let j = 0; j < 4; j++) {
        line([x - 16, y + 11 * j], [x + 13 - (j % 3) * 5, y + 11 * j], 1, 4);
      }
    }
    line([221, y + 54], [603, y + 54], 1, 3);
  }

  if (check) {
    const y = center(0.79);
    ring(648, y, 29, 84, 0, 4);
    poly(
      [
        [631, y - 115],
        [647, y - 99],
        [678, y - 138],
      ],
      1,
      6,
    );
    surface(
      10,
      209,
      (t, v) => [
        445 + 201 * cos(t * PI),
        y + (log ? 335 - y : 395 - y) * sin(t * PI) + v * 27 * sin(t * PI),
      ],
      1,
      3.7,
    );
    const a = log ? 347 : 407;
    poly(
      [
        [460, a - 23],
        [427, a],
        [460, a + 23],
      ],
      1,
      5,
    );
  }

  if (tools) {
    for (const i of [0, 1] as const) {
      const x = 328 + 175 * i;
      const y = 93;
      surface(
        10,
        129,
        (t, v) => [
          x + (53 + 19 * v) * sin(PI * t * 2),
          y + (55 + 21 * v) * cos(PI * t * 2),
        ],
        i,
        3.5,
      );
      line([x, 154], [x, center(x / 820)], i, 4);
      if (i === 0) {
        poly(
          [
            [312, 80],
            [296, 93],
            [312, 106],
          ],
          0,
          4,
        );
        poly(
          [
            [344, 80],
            [360, 93],
            [344, 106],
          ],
          0,
          4,
        );
        line([336, 69], [320, 117], 0, 4);
      } else {
        for (let j = 0; j < 3; j++) ring(x, 77 + j * 16, 22, 7, 1, 3.8);
        line([x - 22, 77], [x - 22, 109], 1, 4);
        line([x + 22, 77], [x + 22, 109], 1, 4);
      }
    }
  }

  return out.join("");
}
