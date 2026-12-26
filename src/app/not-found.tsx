import type { Metadata } from "next";
import Link from "next/link";
import "./not-found.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
  // Without this it would carry the home page's address
  openGraph: { title: "Page not found" },
};

export default function NotFound() {
  return (
    <main id="main" className="lost">
      <div className="wrap">
        <h1 className="display">This page does not exist.</h1>
        <p>The address may have a typo, or the page may have moved.</p>
        <div className="links">
          <Link href="/">Home page</Link>
          <Link href="/blog/">All posts</Link>
        </div>
      </div>
      {/* The hero's line, stopped */}
      <div className="stopped" aria-hidden="true" />
    </main>
  );
}
