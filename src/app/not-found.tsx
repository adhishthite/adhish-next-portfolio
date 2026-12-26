import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="bg-ground">
      <div className="wrap flex min-h-[calc(100dvh-16rem)] flex-col justify-center py-20">
        <h1 className="text-[clamp(3rem,6.6vw,6.1875rem)] leading-[1.02] font-[620] tracking-[-0.06em]">
          Page not found
        </h1>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link href="/" className="control button-primary">
            Go to the home page
          </Link>
          <Link href="/blog/" className="control button-secondary">
            Read my writing
          </Link>
        </div>
      </div>
    </main>
  );
}
