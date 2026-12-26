import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";
import { Card, loadOgFonts, OG_SIZE } from "../_lib/shared";

export const dynamic = "force-static";

export async function GET() {
  const [fonts, portrait] = await Promise.all([
    loadOgFonts(),
    readFile(path.join(process.cwd(), "public", DATA.avatarUrl)),
  ]);
  return new ImageResponse(
    <Card
      title={`I\u2019m ${DATA.name}. ${DATA.headline}`}
      detail={new URL(DATA.url).hostname.replace(/^www\./, "")}
      seed={7}
      portrait={`data:image/jpeg;base64,${portrait.toString("base64")}`}
    />,
    { ...OG_SIZE, fonts },
  );
}
