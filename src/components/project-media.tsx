import Image from "next/image";
import type { Project } from "@/data/types";
import { cn } from "@/lib/utils";

/** A project's picture in a fixed frame. */
export function ProjectMedia({
  project,
  sizes,
  className,
  motion,
}: {
  project: Project;
  sizes: string;
  className?: string;
  /** How the picture moves on scroll; see src/lib/motion/project-media.ts */
  motion: "settle" | "rise";
}) {
  const { image, darkImage } = project;
  if (!image) return null;
  return (
    // "settle" scales the frame with its picture, so no gap opens inside it
    <span
      className={cn("media-frame", className)}
      data-media-frame
      data-motion={motion === "settle" ? motion : undefined}
    >
      <span className="media-layer">
        <Image
          src={image}
          alt=""
          fill
          sizes={sizes}
          className={darkImage ? "dark:hidden" : undefined}
          data-motion={motion === "rise" ? motion : undefined}
        />
        {darkImage && (
          <Image
            src={darkImage}
            alt=""
            fill
            sizes={sizes}
            className="hidden dark:block"
            data-motion={motion}
          />
        )}
      </span>
    </span>
  );
}
