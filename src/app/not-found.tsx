import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="wrap">
      <h1 className="display section-title">This page doesn&rsquo;t exist.</h1>
      <Link className="button" href="/">
        Go to the home page
      </Link>
    </main>
  );
}
