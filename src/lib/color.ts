/**
 * OKLCH to sRGB, for the consumers that cannot parse oklch(): Mermaid, the
 * Open Graph renderer, theme-color and WebGL. Everything else should use the
 * CSS custom properties from src/app/tokens.css directly.
 */

const OKLCH =
  /^\s*oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+(-?[\d.]+)(?:deg)?(?:\s*\/\s*([\d.]+)(%?))?\s*\)\s*$/i;

export type Rgb = [number, number, number];

function parseOklch(value: string): { rgb: Rgb; alpha: number } {
  const match = OKLCH.exec(value);
  if (!match) throw new Error(`Not an oklch() colour: ${value}`);
  const [, l, lPercent, c, h, a, aPercent] = match;
  return {
    rgb: oklabToSrgb(
      Number(l) / (lPercent ? 100 : 1),
      Number(c),
      (Number(h) * Math.PI) / 180,
    ),
    alpha: a === undefined ? 1 : Number(a) / (aPercent ? 100 : 1),
  };
}

function oklabToSrgb(L: number, chroma: number, hue: number): Rgb {
  const a = chroma * Math.cos(hue);
  const b = chroma * Math.sin(hue);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const gamma = (x: number) => {
    const v = x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
    return Math.min(1, Math.max(0, v));
  };
  return [
    gamma(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    gamma(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    gamma(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

/** The OKLCH hue, in degrees, of a #rgb or #rrggbb colour. */
export function hexHue(hex: string): number {
  const digits = hex.slice(1);
  const full =
    digits.length === 3 ? [...digits].map((d) => d + d).join("") : digits;
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = Number.parseInt(full.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const b2 = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return ((Math.atan2(b2, a) * 180) / Math.PI + 360) % 360;
}

/** The same oklch() colour with another hue. */
export function withHue(value: string, hue: number): string {
  const [l, c] = value.slice(value.indexOf("(") + 1).split(/\s+/);
  return `oklch(${l} ${c} ${hue.toFixed(1)})`;
}

/** Gamma-encoded sRGB channels in 0..1, for WebGL uniforms. */
export function oklchToRgb(value: string): Rgb {
  return parseOklch(value).rgb;
}

/** #rrggbb, or #rrggbbaa when the colour has an alpha below 1. */
export function rgbToHex(rgb: Rgb, alpha = 1): string {
  const channels = alpha < 1 ? [...rgb, alpha] : rgb;
  return `#${channels
    .map((channel) =>
      Math.round(channel * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

export function oklchToHex(value: string): string {
  const { rgb, alpha } = parseOklch(value);
  return rgbToHex(rgb, alpha);
}

/** Blend `a` over `b` in sRGB; amount 0 gives `b`, 1 gives `a`. */
export function mixRgb(a: Rgb, b: Rgb, amount: number): Rgb {
  return [0, 1, 2].map((i) => a[i] * amount + b[i] * (1 - amount)) as Rgb;
}
