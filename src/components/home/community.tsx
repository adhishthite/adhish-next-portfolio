import Image from "next/image";
import Link from "next/link";
import { DATA, type CommunityItem, type CommunityLink } from "@/data/resume";
import { Row, Run } from "./run";
import { ShowAll } from "./show-all";

/** Rows shown on phones before "Show all". Keep in sync with site.css. */
const PHONE_ROWS = 5;

function PanelLink({ link }: { link: CommunityLink }) {
  return link.href.startsWith("/") ? (
    <Link href={link.href}>{link.label}</Link>
  ) : (
    <a href={link.href} target="_blank" rel="noopener noreferrer">
      {link.label}
    </a>
  );
}

function Benchmark({
  label,
  results,
}: NonNullable<CommunityItem["benchmark"]>) {
  const slowest = Math.max(...results.map((result) => result.ms));
  return (
    <div className="bench">
      <table>
        <caption>{label}</caption>
        <tbody>
          {results.map((result) => (
            <tr key={result.name}>
              <th scope="row">{result.name}</th>
              <td aria-hidden>
                <div className="bench-track">
                  <div
                    className="bench-bar"
                    style={{ width: `${(result.ms / slowest) * 100}%` }}
                  />
                </div>
              </td>
              <td>{result.display}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Community() {
  const extra = DATA.community.slice(PHONE_ROWS).map((item) => item.id);
  return (
    <Run
      id="community"
      name="Community & OSS"
      after={<ShowAll count={DATA.community.length} extraIds={extra} />}
    >
      {DATA.community.map((item, index) => (
        <Row
          key={item.id}
          id={item.id}
          date={item.date}
          title={item.title}
          note={item.note}
          lead={index === 0}
        >
          <div
            className="panel"
            data-media={item.image || item.benchmark ? true : undefined}
          >
            <div className="panel-text">
              <p>{item.body}</p>
              {item.detail && <p className="panel-quiet">{item.detail}</p>}
              {item.links && (
                <div className="panel-links">
                  {item.links.map((link) => (
                    <PanelLink key={link.href} link={link} />
                  ))}
                </div>
              )}
            </div>
            {item.benchmark && <Benchmark {...item.benchmark} />}
            {item.image && (
              <div className="panel-media">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  sizes="(max-width: 680px) 100vw, 420px"
                />
              </div>
            )}
          </div>
        </Row>
      ))}
    </Run>
  );
}
