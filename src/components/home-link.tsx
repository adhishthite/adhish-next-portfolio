"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * The way home from every page but the home page, where the name is already
 * the headline.
 */
export function HomeLink({ name, avatar }: { name: string; avatar: string }) {
  if (usePathname() === "/") return null;
  return (
    <Link href="/" className="control home-link" aria-label={`${name}, home`}>
      <Image src={avatar} alt="" width={32} height={32} />
      <span>{name}</span>
    </Link>
  );
}
