import { Education } from "@/components/home/education";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { IndexMotion } from "@/components/home/index-motion";
import { Projects } from "@/components/home/projects";
import { Writing } from "@/components/home/writing";

export default function HomePage() {
  return (
    <main id="main" className="shell">
      <Hero />
      <IndexMotion>
        <Experience />
        <Projects />
        <Writing />
        <Education />
      </IndexMotion>
    </main>
  );
}
