# Articles for narrated reels

Rule from Dream (26 Dec 2026): every narrated informative reel posted on Instagram
also gets an article on this site, with the video in it.

1. Upload the finished MP4 (with the voice) to Buffer. Its `source` URL is the video link.
2. Save one clear frame as `public/video/<name>.webp`, 540 x 960.
3. Add an entry to `app/lib/videoArticles.ts`.
   - `releaseAt` is the time the reel is posted, with `+07:00`. The article stays hidden until then,
     and appears within about 5 minutes. No second deploy is needed.
   - If a reel is moved to another time, change `releaseAt` and `published` too.
   - Write a real article in Thai, not a transcript: the idea, the evidence, an example, steps to try.
   - Pick a topic and slug that no other article covers. Link to a related one instead of repeating it.
   - State only facts from the reel's checked sources, list them in `sources`, and say what the study tested.
   - Names we made up: say the logo and colours are concepts. Never imply a client uses them.
   - Prices change: point to the packages section and don't write a number.
   - No em dashes, and no ครับ or คะ.
4. Make it easy to find, quote and link to (search and AI answers). Dream asked for this on 26 Dec 2026.
   - Title and slug: the question people type, with the main Thai keyword near the start.
   - `description`: about 120 to 155 characters, says what the reader gets.
   - `answer`: the title's question answered in 1 to 3 sentences that make sense on their own.
   - `faq`: 3 real follow-up questions with short answers. Don't repeat the article.
   - Internal links: 2 to 4 per article, written `[clear words](/articles/slug)`. Also add a link to the new
     article from 1 or 2 older ones. Links to articles that aren't released yet show as plain text until then.
   - `sources`: link the study itself (DOI, PubMed, JSTOR), not a blog. Name the authors, year and numbers in the text.
     Look for replications or limits and mention them.
   - `og`: a 1200 x 630 share image in `public/og/<slug>.jpg`.
   - `thumb`: an 800 x 500 picture for the lists, in `public/thumb/<slug>.webp`. Art only, no title.
   - `updated`: set it only when the text really changes.
   - Say something only a naming studio would know (our own names, how we test). Don't repeat generic tips.
   - Not worth doing: keyword stuffing, llms.txt for Google, bought links, link swaps, or fake mentions.
     Real backlinks come from people outside the site, so write things worth quoting.
5. Run `npm run lint` and `npm run build`, then merge to `main`. Vercel deploys it.

The videos are served from Buffer's storage, so deleting an upload in Buffer breaks the article's video.

Search engines hear about new articles by themselves: the sitemap updates within 5 minutes, and
`/api/indexnow` tells Bing and others once a day. If you change the home, About or English page, also
update its date in `app/lib/pages.ts`. Google has no such push: ask for indexing in Search Console.
