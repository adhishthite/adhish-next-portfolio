import { ImageResponse } from "next/og";
import { getBlogPosts, getPost } from "@/data/blog";
import { CURRENT_ROLE, DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import {
  DOMAIN,
  flowImage,
  loadOgFonts,
  OG_COLORS,
  OG_SIZE,
} from "../../_lib/shared";

export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { image: string };

export async function generateStaticParams(): Promise<Params[]> {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ image: `${post.slug}.png` }));
}

/** Step the title size down as it gets longer so it stays within three lines. */
function titleSize(title: string): number {
  const length = title.length;
  if (length <= 32) return 104;
  if (length <= 46) return 88;
  if (length <= 80) return 76;
  return 64;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<Params> },
) {
  const { image } = await params;
  const slug = image.replace(/\.png$/, "");
  const post = image.endsWith(".png") ? await getPost(slug) : null;
  if (!post) return new Response("Not found", { status: 404 });

  const fonts = await loadOgFonts();
  const { title, publishedAt } = post.metadata;
  const fontSize = titleSize(title);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        backgroundColor: OG_COLORS.ground,
        color: OG_COLORS.ink,
        fontFamily: "DM Sans",
        padding: "64px 80px 56px",
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: ImageResponse renders plain img */}
      <img
        src={flowImage()}
        alt=""
        width={1280}
        height={170}
        // Low enough to pass under a title of three lines
        style={{ position: "absolute", left: -40, bottom: 80 }}
      />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 26, color: OG_COLORS.slate }}>
          {`${formatDate(publishedAt)}, ${post.readingTime} min read`}
        </div>
        <div
          style={{
            display: "block",
            marginTop: 24,
            fontSize,
            fontWeight: 600,
            lineHeight: 1.08,
            letterSpacing: "-0.045em",
            lineClamp: 3,
          }}
        >
          {title}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 28,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ fontWeight: 600 }}>{DATA.name}</div>
          <div style={{ color: OG_COLORS.slate }}>
            {`${CURRENT_ROLE.title} at ${CURRENT_ROLE.company}`}
          </div>
        </div>
        <div style={{ color: OG_COLORS.action }}>{DOMAIN}</div>
      </div>
    </div>,
    { ...OG_SIZE, fonts },
  );
}
