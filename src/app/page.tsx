import type { Metadata } from "next";
import { Education } from "@/components/home/education";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero/hero";
import { Projects } from "@/components/home/projects";
import { Writing } from "@/components/home/writing";
import { DATA } from "@/data/resume";
import { profilePageJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [{ url: "/rss.xml", title: DATA.name }],
    },
  },
};

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePageJsonLd),
        }}
      />
      <Hero />
      <Projects />
      <Experience />
      <Writing />
      <Education />
    </main>
  );
}
