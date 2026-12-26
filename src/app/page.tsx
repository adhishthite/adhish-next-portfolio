import { Education } from "@/components/home/education";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Projects } from "@/components/home/projects";
import { Writing } from "@/components/home/writing";
import { jsonLd, profilePageNode } from "@/lib/structured-data";
import "@/components/home/sections.css";

export default function HomePage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(profilePageNode()) }}
      />
      <Hero />
      <Projects />
      <Experience />
      <Writing />
      <Education />
    </main>
  );
}
