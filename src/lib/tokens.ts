/**
 * Server-only reader for src/app/tokens.css, used where a colour is needed at
 * build time (Open Graph cards, theme-color).
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { oklchToHex } from "@/lib/color";

const css = readFileSync(
  path.join(process.cwd(), "src/app/tokens.css"),
  "utf-8",
);

/** sRGB hex for every token in the first block that opens with `selector`. */
function readBlock(selector: string): (name: string) => string {
  const start = css.indexOf(`\n${selector} {`);
  const block = css.slice(start, css.indexOf("\n}", start));
  const tokens = new Map(
    [...block.matchAll(/--([\w-]+):\s*(oklch\([^)]*\))/g)].map((match) => [
      match[1],
      match[2],
    ]),
  );
  return (name) => {
    const value = tokens.get(name);
    if (start < 0 || !value) throw new Error(`Missing token --${name}`);
    return oklchToHex(value);
  };
}

export const lightToken = readBlock(":root");
export const darkToken = readBlock(".dark");
