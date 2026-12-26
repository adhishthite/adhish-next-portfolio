import { readFileSync } from "node:fs";
import path from "node:path";
import { toHex } from "./color";

/**
 * tokens.css as sRGB hex, for what cannot read CSS: theme-color and the share
 * cards. Server only, and only used by pages rendered at build time.
 */
const css = readFileSync(
  path.join(process.cwd(), "src/app/tokens.css"),
  "utf-8",
);

export function token(name: string): { light: string; dark: string } {
  // The first match is the sRGB value. The wide-gamut ones come after it.
  const value = new RegExp(`--${name}:\\s*([^;]+);`).exec(css)?.[1];
  const [light, dark] = value?.match(/oklch\([^)]+\)/g) ?? [];
  if (!light) throw new Error(`No colour token called ${name}`);
  return { light: toHex(light), dark: toHex(dark ?? light) };
}
