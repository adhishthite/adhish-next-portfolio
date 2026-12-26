import Image from "next/image";
import type { Project } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * A project's picture in a fixed frame.
 *
 * Hooks for motion: [data-media-frame] clips, [data-media-layer] is free to
 * move inside it, and data-project names the pair for view transitions.
 */
export function ProjectMedia({
  project,
  sizes,
  className,
}: {
  project: Project;
  sizes: string;
  className?: string;
}) {
  const { image, darkImage, title } = project;
  if (!image) return null;
  return (
    <span
      className={cn("media-frame", className)}
      data-media-frame
      data-project={title}
    >
      <span className="media-layer" data-media-layer>
        <Image
          src={image}
          alt=""
          fill
          sizes={sizes}
          className={darkImage ? "dark:hidden" : undefined}
        />
        {darkImage && (
          <Image
            src={darkImage}
            alt=""
            fill
            sizes={sizes}
            className="hidden dark:block"
          />
        )}
      </span>
    </span>
  );
}
