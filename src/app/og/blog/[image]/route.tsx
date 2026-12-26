import { ImageResponse } from "next/og";
import { getBlogPosts, getPost } from "@/data/blog";
import { formatDate } from "@/lib/dates";
import { seedFrom } from "@/lib/runs";
import { Card, loadOgFonts, OG_SIZE } from "../../_lib/shared";

export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { image: string };

export async function generateStaticParams(): Promise<Params[]> {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ image: `${post.slug}.png` }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<Params> },
) {
  const { image } = await params;
  const slug = image.replace(/\.png$/, "");
  const post = image.endsWith(".png") ? await getPost(slug) : null;
  if (!post) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    <Card
      title={post.metadata.title}
      detail={formatDate(post.metadata.publishedAt)}
      seed={seedFrom(slug)}
    />,
    { ...OG_SIZE, fonts: await loadOgFonts() },
  );
}
