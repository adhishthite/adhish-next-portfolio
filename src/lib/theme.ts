/**
 * Light and dark come from CSS: `color-scheme` plus light-dark() tokens. With
 * nothing stored the site follows the system. The toggle stores a scheme only
 * when it differs from the system's, so a second press goes back to following.
 */
const KEY = "color-scheme";

type Scheme = "light" | "dark";

/**
 * Runs in <head> before first paint: the stored theme, so it never flashes,
 * and whether CSS or a script moves the Experience track.
 */
export const HEAD_SCRIPT = `try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}document.documentElement.dataset.axis=CSS.supports("animation-timeline: --a")&&CSS.supports("animation-range: contain")?"css":"js"`;

const systemScheme = (): Scheme =>
  matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

/** Reflect a stored choice, or null for "follow the system", in the page. */
export function applyScheme(stored: string | null) {
  const root = document.documentElement;
  const pinned = stored === "light" || stored === "dark" ? stored : null;
  if (pinned) root.dataset.theme = pinned;
  else delete root.dataset.theme;
  // Browser chrome only understands media queries. To pin it, give both tags
  // the colour that one of them was served with.
  const metas = [
    ...document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]'),
  ];
  for (const meta of metas) meta.dataset.own ??= meta.content;
  const wanted = metas.find((meta) => pinned && meta.media.includes(pinned));
  for (const meta of metas) {
    meta.content = (wanted ?? meta).dataset.own ?? meta.content;
  }
}

export function toggleScheme() {
  const current = document.documentElement.dataset.theme ?? systemScheme();
  const next: Scheme = current === "dark" ? "light" : "dark";
  const stored = next === systemScheme() ? null : next;
  try {
    if (stored) localStorage.setItem(KEY, stored);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage is blocked: the choice still applies to this page
  }
  applyScheme(stored);
}

/** Keep other open tabs in step. */
export function watchScheme() {
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) applyScheme(event.newValue);
  };
  applyScheme(document.documentElement.dataset.theme ?? null);
  addEventListener("storage", onStorage);
  return () => removeEventListener("storage", onStorage);
}
