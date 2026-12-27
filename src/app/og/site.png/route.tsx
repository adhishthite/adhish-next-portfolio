import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { CURRENT_ROLE, DATA, MAIN_OPENING } from "@/data/resume";
import { DOMAIN, loadOgFonts, OG_COLORS, OG_SIZE } from "../_lib/shared";

export const dynamic = "force-static";

/** The opening of the site as a card: name across the top, photo, statement. */
export async function GET() {
  const [fonts, portrait] = await Promise.all([
    loadOgFonts(),
    readFile(path.join(process.cwd(), "public", DATA.avatarUrl)),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "52px 64px 56px",
        backgroundColor: OG_COLORS.paper,
        color: OG_COLORS.ink,
        fontFamily: "IBM Plex Sans",
        fontSize: 28,
      }}
    >
      <div
        style={{
          fontFamily: "Schibsted Grotesk",
          fontSize: 184,
          lineHeight: 1,
          letterSpacing: "-0.042em",
          whiteSpace: "nowrap",
        }}
      >
        {DATA.name}
      </div>
      <div
        style={{
          display: "flex",
          flex: 1,
          gap: 48,
          marginTop: 32,
          paddingTop: 36,
          borderTop: `1px solid ${OG_COLORS.rule}`,
        }}
      >
        {/* biome-ignore lint/performance/noImgElement: ImageResponse renders plain img */}
        <img
          src={`data:image/jpeg;base64,${portrait.toString("base64")}`}
          alt=""
          width={215}
          height={257}
          style={{ borderRadius: 6, objectFit: "cover" }}
        />
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ color: OG_COLORS.muted }}>
              {`${CURRENT_ROLE.title} at ${CURRENT_ROLE.company}`}
            </div>
            <div
              style={{
                fontFamily: "Schibsted Grotesk",
                fontSize: 44,
                lineHeight: 1.2,
                letterSpacing: "-0.028em",
              }}
            >
              {MAIN_OPENING.statement}
            </div>
          </div>
          <div style={{ color: OG_COLORS.muted }}>{DOMAIN}</div>
        </div>
      </div>
    </div>,
    { ...OG_SIZE, fonts },
  );
}
