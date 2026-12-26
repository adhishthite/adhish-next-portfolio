/**
 * oklch() to sRGB, for the few places that cannot parse it. On the server that
 * is the share cards and theme-color (toHex). In the browser it is WebGL and
 * Mermaid (readRgb). Everything else uses the CSS tokens directly.
 */
export type Oklch = [lightness: number, chroma: number, hue: number];

export function parseOklch(css: string): Oklch {
  const numbers = css.match(/oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.-]+)/);
  if (!numbers) throw new Error(`Not an oklch() colour: ${css}`);
  const [, l, percent, c, h] = numbers;
  return [Number(l) / (percent ? 100 : 1), Number(c), Number(h)];
}

/** Gamma-encoded sRGB, 0 to 1. Values outside the gamut are clipped. */
export function toRgb([l, c, h]: Oklch): [number, number, number] {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const encode = (v: number) => {
    const x = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
    return Math.min(1, Math.max(0, x));
  };
  return [
    encode(4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S),
    encode(-1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S),
    encode(-0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S),
  ];
}

export function toHex(css: string): string {
  return `#${toRgb(parseOklch(css))
    .map((v) =>
      Math.round(v * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

/**
 * The sRGB value of any CSS colour, worked out by the browser. The build may
 * rewrite oklch() as lab(), so computed styles cannot be parsed by hand.
 */
export function readRgb(css: string): [number, number, number] {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return [0, 0, 0];
  context.fillStyle = css;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}
