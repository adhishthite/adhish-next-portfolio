import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Projects } from "@/components/home/projects";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Projects />
      <Experience />
    </main>
  );
}
