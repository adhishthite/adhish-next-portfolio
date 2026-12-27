import { Community } from "@/components/home/community";
import { Education } from "@/components/home/education";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { IndexMotion } from "@/components/home/index-motion";
import { Writing } from "@/components/home/writing";

export default function HomePage() {
  return (
    <main id="main" className="shell">
      <Hero />
      <IndexMotion>
        <Experience />
        <Community />
        <Writing />
        <Education />
      </IndexMotion>
    </main>
  );
}
