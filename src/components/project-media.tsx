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
    <span className={cn("media-frame", className)} data-media-frame>
      <span className="media-layer">
        <Image
          src={image}
          alt=""
          fill
          sizes={sizes}
          className={darkImage ? "dark:hidden" : undefined}
          data-motion={motion}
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
