import { DATA } from "@/data/resume";

/** Shows the line the boot script in layout.tsx picked, hides the first one. */
const pickedLine = DATA.openings
  .slice(1)
  .map(
    (_, index) =>
      `[data-opening="${index + 1}"] .opening{display:none}[data-opening="${index + 1}"] .opening[data-line="${index + 1}"]{display:contents}`,
  )
  .join("");

/**
 * Every opening line is in the page and CSS shows one, so the choice is made
 * before first paint and stays put when the visitor comes back from a post.
 */
export function Opening() {
  return (
    <>
      <style>{pickedLine}</style>
      {DATA.openings.map(({ statement, focus }, index) => (
        <div key={statement} className="opening" data-line={index}>
          <p className="hero-statement">{statement}</p>
          <p className="hero-focus">{focus}</p>
        </div>
      ))}
    </>
  );
}
