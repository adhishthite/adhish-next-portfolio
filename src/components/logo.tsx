import Image from "next/image";
import "./logo.css";

/**
 * A company or university mark on one white tile, the same in both themes, so
 * no mark is recoloured. The .jpeg files are square app icons and fill the
 * tile. The rest get a margin. No file: the plain initial.
 */
export function Logo({ src, name }: { src?: string; name: string }) {
  return (
    <span
      className="logo"
      data-fills={src?.endsWith(".jpeg") || undefined}
      aria-hidden="true"
    >
      {src ? <Image src={src} alt="" width={128} height={128} /> : name[0]}
    </span>
  );
}
