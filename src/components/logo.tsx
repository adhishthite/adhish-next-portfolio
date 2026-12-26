import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** Local file in public/. Without one the initial stands in. */
  src?: string;
  /** Only used for the initial; the name is always printed beside the logo */
  name: string;
  /** Share of the tile the mark fills; 1 for marks with their own ground */
  scale?: number;
  /** Tile edge in px */
  size?: number;
  className?: string;
}

/**
 * Company and university marks, all in the same tile so square images, wide
 * marks and tall crests read as a set. The tile stays light in both themes and
 * brand colours are never altered. Decorative: hidden from assistive tech.
 */
export function Logo({
  src,
  name,
  scale = 1,
  size = 44,
  className,
}: LogoProps) {
  const inner = Math.round(size * scale);
  return (
    <span
      aria-hidden
      className={cn("logo-tile", className)}
      style={{ width: size, height: size }}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          width={inner}
          height={inner}
          className="object-contain"
          style={{ width: inner, height: inner }}
        />
      ) : (
        <span className="logo-initial" style={{ fontSize: size * 0.45 }}>
          {name[0]}
        </span>
      )}
    </span>
  );
}
