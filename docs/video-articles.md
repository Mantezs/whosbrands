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
4. Run `npm run lint` and `npm run build`, then merge to `main`. Vercel deploys it.

The videos are served from Buffer's storage, so deleting an upload in Buffer breaks the article's video.
