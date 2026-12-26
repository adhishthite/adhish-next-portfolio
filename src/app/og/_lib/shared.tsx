import { readFile } from "node:fs/promises";
import path from "node:path";
import { drawSystem, VIEW_BOX } from "@/components/home/hero/system-form";
import { DATA } from "@/data/resume";
import { lightToken } from "@/lib/tokens";

/** Shared pieces for the generated Open Graph cards (1200×630). */

export const OG_SIZE = { width: 1200, height: 630 } as const;

/** The renderer cannot parse oklch(), so tokens arrive converted to sRGB. */
export const OG_COLORS = {
  ground: lightToken("ground"),
  ink: lightToken("ink"),
  slate: lightToken("slate"),
  edge: lightToken("edge"),
  action: lightToken("action"),
  second: lightToken("second"),
} as const;

export const DOMAIN = new URL(DATA.url).hostname.replace(/^www\./, "");

const FONT_DIR = path.join(process.cwd(), "src/assets/fonts");

export function loadOgFonts() {
  return Promise.all(
    ([400, 500, 600] as const).map(async (weight) => ({
      name: "DM Sans",
      data: await readFile(path.join(FONT_DIR, `DMSans-${weight}.woff`)),
      weight,
      style: "normal" as const,
    })),
  );
}

/** The hero's request flow with one path, as an image for the card. */
export function flowImage(): string {
  const tones = [OG_COLORS.action, OG_COLORS.second, OG_COLORS.ink];
  const lines = drawSystem(0).replace(
    /class="t(\d)( line)?"/g,
    (_, tone) => `stroke="${tones[Number(tone)]}"`,
  );
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEW_BOX}" preserveAspectRatio="none" width="820" height="500" fill="none" stroke-width="2.1" stroke-linecap="round" stroke-dasharray="0.1 3.4">${lines}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
