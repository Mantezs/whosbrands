import { unstable_cache } from "next/cache";
import { getPublicPages } from "../../lib/pages";
import { SITE_URL } from "../../lib/site";

// Tells Bing and the other IndexNow search engines about new and changed pages.
// Google does not use IndexNow. Vercel calls this once a day (vercel.json), after the
// evening article is out. Add ?all=1 to send every page, for example after a redesign.

// Not a secret: IndexNow requires it to be public at /<key>.txt.
const KEY = "bda7107217d339ee164b7872e9302175";
const DAYS = 2;

// Cached by day and list, so opening this address again doesn't send the same list twice.
const submit = unstable_cache(
  async (_day: string, urlList: string[]) => {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(SITE_URL).host, key: KEY, keyLocation: `${SITE_URL}/${KEY}.txt`, urlList }),
      cache: "no-store",
    });
    // Throwing keeps a failed try out of the cache, so the next call tries again.
    if (!res.ok) throw new Error(`IndexNow answered ${res.status}`);
    return res.status;
  },
  ["indexnow"],
  { revalidate: 86400 }
);

export async function GET(request: Request) {
  // Preview deployments must not announce anything.
  if (process.env.VERCEL_ENV !== "production") return Response.json({ skipped: "not production" });

  const all = new URL(request.url).searchParams.get("all") === "1";
  const since = Date.now() - DAYS * 86400_000;
  const urls = getPublicPages()
    .filter((p) => all || (p.changed && p.changed.getTime() >= since))
    .map((p) => p.url);
  if (!urls.length) return Response.json({ submitted: 0 });

  try {
    const status = await submit(new Date().toISOString().slice(0, 10), urls);
    return Response.json({ submitted: urls.length, status, urls });
  } catch (err) {
    console.error("IndexNow failed", err);
    return Response.json({ error: "IndexNow did not accept the list" }, { status: 502 });
  }
}
