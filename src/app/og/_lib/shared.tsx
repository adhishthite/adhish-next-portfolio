import { readFile } from "node:fs/promises";
import path from "node:path";
import { CURRENT_ROLE, DATA } from "@/data/resume";
import { BLEED, HEIGHT, LENGTH, makeRuns, routePaths } from "@/lib/runs";
import { token } from "@/lib/tokens";

/** Shared pieces for the generated share cards (1200x630), in the light theme. */

export const OG_SIZE = { width: 1200, height: 630 } as const;

export const INK = token("ink").light;
const QUIET = token("quiet").light;
const GROUND = token("ground").light;
const ROUTES = [1, 2, 3].map((n) => token(`route-${n}`).light);

const asset = (file: string) =>
  readFile(path.join(process.cwd(), "src/assets/fonts", file));

export async function loadOgFonts() {
  const [display, body] = await Promise.all([
    asset("AnekLatin-Condensed-SemiBold.woff"),
    asset("AnekLatin-Regular.woff"),
  ]);
  return [
    { name: "Anek Condensed", data: display, weight: 600 as const },
    { name: "Anek", data: body, weight: 400 as const },
  ];
}

/** Height of the line on the card, in pixels. */
const MIDDLE = 408;

/** The hero drawing, from `start` to the right edge. Each post has its own seed. */
function Drawing({ seed, start }: { seed: number; start: number }) {
  const scale = (OG_SIZE.width - start) / (LENGTH + BLEED);
  const high = HEIGHT * scale;
  const left = start / scale;
  return (
    <svg
      style={{ position: "absolute", top: MIDDLE - high / 2, left: 0 }}
      width={OG_SIZE.width}
      height={high}
      viewBox={`${-left} ${-HEIGHT / 2} ${OG_SIZE.width / scale} ${HEIGHT}`}
    >
      {routePaths(makeRuns(66, seed)).map((d, route) => (
        <path
          key={ROUTES[route]}
          d={d}
          fill="none"
          stroke={ROUTES[route]}
          strokeWidth={1.4 / scale}
        />
      ))}
      <path
        d={`M${-left} 0H${LENGTH + BLEED}`}
        stroke={INK}
        strokeWidth={5 / scale}
      />
    </svg>
  );
}

/** The largest size, in pixels, that keeps a title on two lines. */
const titleSize = (title: string) =>
  Math.min(112, Math.floor(5700 / title.length));

export function Card({
  title,
  detail,
  seed,
  portrait,
}: {
  title: string;
  detail: string;
  seed: number;
  /** Data URL. Stands at the start of the line. */
  portrait?: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "52px 64px",
        backgroundColor: GROUND,
        color: INK,
        fontFamily: "Anek",
      }}
    >
      <div
        style={{
          display: "block",
          fontFamily: "Anek Condensed",
          fontWeight: 600,
          fontSize: titleSize(title),
          lineHeight: 0.96,
          letterSpacing: "-0.018em",
          lineClamp: 3,
        }}
      >
        {title}
      </div>
      <Drawing seed={seed} start={portrait ? 240 : 100} />
      {portrait && (
        // biome-ignore lint/performance/noImgElement: ImageResponse renders plain img
        <img
          src={portrait}
          alt=""
          width={190}
          height={190}
          style={{
            position: "absolute",
            top: MIDDLE - 95,
            left: 64,
            width: 190,
            height: 190,
            borderRadius: 95,
            objectFit: "cover",
          }}
        />
      )}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 27,
          lineHeight: 1,
        }}
      >
        <div style={{ display: "flex" }}>
          {`${DATA.name}, ${CURRENT_ROLE.title} at ${CURRENT_ROLE.company}`}
        </div>
        <div style={{ display: "flex", color: QUIET }}>{detail}</div>
      </div>
    </div>
  );
}
