"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

interface NavItem {
  href: string;
  label: string;
}

export function SiteHeader({
  name,
  items,
}: {
  name: string;
  items: readonly NavItem[];
}) {
  const pathname = usePathname();
  const [first, ...rest] = name.split(" ");
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        {first}
        <span className="surname">&nbsp;{rest.join(" ")}</span>
      </Link>
      <nav aria-label="Main">
        <ul>
          {items.map((item) => (
            <li key={item.href}>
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
