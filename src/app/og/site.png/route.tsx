import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { CURRENT_ROLE, DATA } from "@/data/resume";
import {
  DOMAIN,
  flowImage,
  loadOgFonts,
  OG_COLORS,
  OG_SIZE,
} from "../_lib/shared";

export const dynamic = "force-static";

export async function GET() {
  const [fonts, portrait] = await Promise.all([
    loadOgFonts(),
    readFile(path.join(process.cwd(), "public", DATA.avatarUrl)),
  ]);
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        backgroundColor: OG_COLORS.ground,
        color: OG_COLORS.ink,
        fontFamily: "DM Sans",
        padding: "64px 80px",
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: ImageResponse renders plain img */}
      <img
        src={flowImage()}
        alt=""
        width={1280}
        height={300}
        style={{ position: "absolute", left: -40, bottom: -36 }}
      />
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 112,
              fontWeight: 600,
              lineHeight: 1,
              letterSpacing: "-0.06em",
            }}
          >
            {DATA.name}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 36,
              fontWeight: 500,
              letterSpacing: "-0.03em",
            }}
          >
            {`${CURRENT_ROLE.title} at ${CURRENT_ROLE.company}`}
          </div>
          <div style={{ marginTop: 14, fontSize: 28, color: OG_COLORS.slate }}>
            {DATA.intro}
          </div>
          <div style={{ marginTop: 36, fontSize: 24, color: OG_COLORS.action }}>
            {DOMAIN}
          </div>
        </div>
        {/* biome-ignore lint/performance/noImgElement: ImageResponse renders plain img */}
        <img
          src={portraitSrc}
          alt=""
          width={232}
          height={232}
          style={{
            borderRadius: 232,
            objectFit: "cover",
            objectPosition: "center 28%",
          }}
        />
      </div>
    </div>,
    { ...OG_SIZE, fonts },
  );
}
