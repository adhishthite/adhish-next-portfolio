import { readFile } from "node:fs/promises";
import path from "node:path";
import { DATA } from "@/data/resume";

/** Shared pieces for the generated Open Graph cards (1200×630). */

export const OG_SIZE = { width: 1200, height: 630 } as const;

/** The light palette from globals.css in hex: the card renderer has no OKLCH. */
export const OG_COLORS = {
  paper: "#e8dfd4",
  ink: "#19130f",
  muted: "#4f4740",
  rule: "#cbc1b5",
} as const;

export const DOMAIN = new URL(DATA.url).hostname.replace(/^www\./, "");

const FONT_DIR = path.join(process.cwd(), "src/assets/fonts");

async function font(file: string, name: string, weight: 400 | 500) {
  return {
    name,
    data: await readFile(path.join(FONT_DIR, file)),
    weight,
    style: "normal" as const,
  };
}

export function loadOgFonts() {
  return Promise.all([
    font("SchibstedGrotesk-Medium.woff", "Schibsted Grotesk", 500),
    font("IBMPlexSans-Regular.woff", "IBM Plex Sans", 400),
  ]);
}
