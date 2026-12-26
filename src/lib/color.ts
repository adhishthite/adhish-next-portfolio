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
