"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Header link that marks the section of the site you are in. */
export function NavLink({
  href,
  wide,
  children,
}: {
  href: string;
  /** Hidden on phones */
  wide?: boolean;
  children: ReactNode;
}) {
  const pathname = usePathname();
  return (
    <Link
      href={href}
      data-wide={wide || undefined}
      aria-current={
        !href.includes("#") && pathname.startsWith(href) ? "page" : undefined
      }
      onNavigate={(event) => {
        // The router ignores a link to the section already in the address bar
        const { hash, pathname: path } = new URL(href, window.location.href);
        if (path !== pathname || !hash || hash !== window.location.hash) return;
        event.preventDefault();
        document.getElementById(hash.slice(1))?.scrollIntoView();
      }}
    >
      {children}
    </Link>
  );
}

/** Name and photo in the header. On the homepage it goes back to the top. */
export function BrandLink({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      className="brand"
      aria-label={label}
      onNavigate={(event) => {
        if (pathname !== "/") return;
        event.preventDefault();
        window.history.replaceState(null, "", "/");
        window.scrollTo({ top: 0 });
      }}
    >
      {children}
    </Link>
  );
}
