import Image from "next/image";
import Link from "next/link";
import { CURRENT_ROLE, DATA } from "@/data/resume";
import { PauseButton, SystemCanvas } from "./system-canvas";
import { SYSTEM_SEED, SystemLines, SystemMarks } from "./system-drawing";
import "./hero.css";

export function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="intro">
        <h1 id="hero-title" className="display">
          I&rsquo;m {DATA.name}. {DATA.headline}
        </h1>
        <p className="role">
          {CURRENT_ROLE.title} at {CURRENT_ROLE.company}
        </p>
        <p className="summary">{DATA.summary}</p>
        <div className="acts">
          <a className="button solid" href={`mailto:${DATA.contact.email}`}>
            Email me
          </a>
          <a className="button" href={DATA.resumeUrl}>
            Read my résumé
          </a>
        </div>
      </div>

      <div className="system" data-system>
        <Image
          className="portrait"
          src={DATA.avatarUrl}
          alt={`${DATA.name}, smiling, in glasses and a navy shirt`}
          width={960}
          height={1280}
          sizes="(min-width: 68.75rem) 15rem, 8rem"
          priority
        />
        <div className="drawing">
          <div className="flow" aria-hidden="true">
            <SystemLines />
            <SystemCanvas seed={SYSTEM_SEED} />
            <SystemMarks />
          </div>
          <div className="demo-line" />
        </div>
        <ul className="areas">
          {DATA.areas.map((area) => (
            <li key={area.name}>
              <h2>{area.name}</h2>
              {area.href.startsWith("/") ? (
                <Link href={area.href}>{area.proof}</Link>
              ) : (
                <a href={area.href}>{area.proof}</a>
              )}
            </li>
          ))}
        </ul>
        <div className="legend">
          <p>Each line is a simulated request.</p>
          <PauseButton />
        </div>
      </div>
    </section>
  );
}
