"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

interface NavItem {
  href: string;
  label: string;
}

/** Phones show the brand, Projects, Writing and the theme switch in one row. */
const PHONE = new Set(["Projects", "Writing"]);

export function SiteHeader({
  name,
  items,
}: {
  name: string;
  items: readonly NavItem[];
}) {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        {name}
      </Link>
      <nav aria-label="Main">
        <ul>
          {items.map((item) => (
            <li
              key={item.href}
              className={PHONE.has(item.label) ? undefined : "wide"}
            >
              <Link
                href={item.href}
                aria-current={
                  item.href === "/blog/" && pathname.startsWith("/blog")
                    ? "page"
                    : undefined
                }
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ThemeToggle />
    </header>
  );
}
