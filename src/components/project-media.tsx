import Image from "next/image";
import { ViewTransition } from "react";
import type { Project } from "@/data/types";
import { morphName } from "@/lib/morph";
import { cn } from "@/lib/utils";

/** A project's picture in a fixed frame. */
export function ProjectMedia({
  project,
  sizes,
  className,
  motion,
  morphTo,
}: {
  project: Project;
  sizes: string;
  className?: string;
  /** How the picture moves on scroll; see src/lib/motion/project-media.ts */
  motion: "settle" | "rise";
  /** Slug of the post whose lead image this picture morphs into */
  morphTo?: string;
}) {
  const { image, darkImage } = project;
  if (!image) return null;
  const picture = (
    <Image
      src={image}
      alt=""
      fill
      sizes={sizes}
      className={darkImage ? "dark:hidden" : undefined}
      data-motion={motion}
    />
  );
  return (
    <span className={cn("media-frame", className)} data-media-frame>
      <span className="media-layer">
        {morphTo ? (
          <ViewTransition {...morphName("art", morphTo)}>
            {picture}
          </ViewTransition>
        ) : (
          picture
        )}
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
