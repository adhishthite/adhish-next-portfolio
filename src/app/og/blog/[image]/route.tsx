import { ImageResponse } from "next/og";
import { getBlogPosts, getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import { DOMAIN, loadOgFonts, OG_COLORS, OG_SIZE } from "../../_lib/shared";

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
  if (length <= 56) return 88;
  return 72;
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
        padding: "64px 64px 56px",
        backgroundColor: OG_COLORS.paper,
        color: OG_COLORS.ink,
        fontFamily: "IBM Plex Sans",
        fontSize: 28,
      }}
    >
      <div
        style={{
          display: "block",
          fontFamily: "Schibsted Grotesk",
          fontSize,
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
          lineClamp: 4,
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          paddingTop: 28,
          borderTop: `1px solid ${OG_COLORS.rule}`,
        }}
      >
        <div>{DATA.name}</div>
        <div style={{ color: OG_COLORS.muted }}>{formatDate(publishedAt)}</div>
        <div style={{ color: OG_COLORS.muted }}>{DOMAIN}</div>
      </div>
    </div>,
    { ...OG_SIZE, fonts },
  );
}
