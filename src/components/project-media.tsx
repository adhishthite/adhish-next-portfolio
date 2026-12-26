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
  motion?: "rise";
}) {
  const { image } = project;
  if (!image) return null;
  return (
    <span className={cn("media-frame", className)} data-media-frame>
      <span className="media-layer">
        <Image src={image} alt="" fill sizes={sizes} data-motion={motion} />
      </span>
    </span>
  );
}
