import Image from "next/image";
import "./logo.css";

/** Marks that come as an app icon, on a dark square of their own. */
const ICONS = new Set(["/synapse.jpeg", "/geminidata.jpeg", "/zuora.jpeg"]);

/**
 * A company or university mark on one white tile, the same in both themes, so
 * no mark is recoloured. App icons sit inside it like any other mark. No file:
 * the plain initial.
 */
export function Logo({ src, name }: { src?: string; name: string }) {
  return (
    <span
      className="logo"
      data-icon={(src && ICONS.has(src)) || undefined}
      aria-hidden="true"
    >
      {src ? <Image src={src} alt="" width={128} height={128} /> : name[0]}
    </span>
  );
}
