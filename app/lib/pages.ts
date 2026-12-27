import { getArticles } from "./articles";
import { SITE_URL } from "./site";
import { WORKS } from "./work";

// Every public page and when its content last really changed. Used by the sitemap and
// IndexNow. Google only trusts these dates if they are true, so change one only when
// the page's text, links or structured data change. Leave it out if unknown.
const CHANGED = {
  home: "2026-12-27",
  about: "2026-12-27",
  english: "2026-12-27",
  lucky: "2026-12-27",
};

export type PublicPage = { url: string; changed?: Date };

export function getPublicPages(): PublicPage[] {
  const articles = getArticles().map((a) => ({
    url: `${SITE_URL}/articles/${a.slug}`,
    changed: new Date(Math.max(...[a.published, a.releaseAt, a.updated].flatMap((d) => (d ? [Date.parse(d)] : [])))),
  }));
  // The home page and the article list both show the newest articles.
  const released = getArticles().map((a) => Date.parse(a.releaseAt ?? a.published));
  const newest = Math.max(...released);
  return [
    { url: SITE_URL, changed: new Date(Math.max(Date.parse(CHANGED.home), newest)) },
    { url: `${SITE_URL}/about`, changed: new Date(CHANGED.about) },
    { url: `${SITE_URL}/brand-naming-bangkok`, changed: new Date(CHANGED.english) },
    { url: `${SITE_URL}/lucky-name-checker`, changed: new Date(CHANGED.lucky) },
    { url: `${SITE_URL}/articles`, changed: new Date(newest) },
    ...articles,
    ...WORKS.map((w) => ({ url: `${SITE_URL}/work/${w.slug}` })),
  ];
}
