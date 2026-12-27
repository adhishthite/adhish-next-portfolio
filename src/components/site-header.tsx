import Image from "next/image";
import { DATA } from "@/data/resume";
import { BrandLink, NavLink } from "./nav-link";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <BrandLink label={`${DATA.name}, home`}>
          <Image src={DATA.avatarUrl} alt="" width={32} height={32} />
          <span>{DATA.name}</span>
        </BrandLink>
        <nav aria-label="Main" className="site-nav">
          <NavLink href="/#experience">Experience</NavLink>
          <NavLink href="/#community">
            <span className="nav-long">Community &amp; </span>OSS
          </NavLink>
          <NavLink href="/blog/">Writing</NavLink>
          <NavLink href="#contact" wide>
            Contact
          </NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
