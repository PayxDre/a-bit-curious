# A Bit Curious

A free, interactive course on money and Bitcoin: https://www.a-bit-curious.com

No build step, no framework, no tracking. The site is static files served by
Cloudflare Workers (`wrangler.jsonc`).

## Layout

| Path | What it is |
|---|---|
| `index.html` | All lesson markup and styles |
| `app.js` | Core app: navigation, live data, the original demos, exam, Signet lab |
| `js/live.js` | The fourteen live pictures in the lessons: one thing to touch, one sentence that changes |
| `rabbit-hole/` | A standalone page: 500 linked questions. `holes-*.js` hold the text and links, `app.js` draws them. A link to a missing question throws |
| `js/engage.js` | Mounts the live pictures, your payment, reading depth, progress, course completion |
| `js/demos.js` | The sending practice, attack odds, and some exam questions |
| `js/figures.js` | Phone versions of the lesson pictures |
| `js/opening.js` | The sixty-second opening on the homepage |
| `embed/` | Mining demo that other sites can frame |
| `tests/` | Browser tests |
| `sw.js` | Offline support |
| `lessons/` | Generated full-text page per lesson, for search engines |
| `for-bots/`, `llms.txt` | Machine-readable course data |
| `scripts/` | Checks and generators |

## Working on it

```
python3 -m http.server 8899        # then open http://localhost:8899
python3 scripts/check-js.py        # syntax-check every script
python3 scripts/gen-seo-pages.py   # regenerate lessons/, sitemap.xml, bot metadata
node tests/browser.js              # browser tests (needs: npm i playwright)
```

CI runs all three and fails if the generated files are out of date, so run
the generator after changing lesson text and commit the result.

When you re-verify the hand-maintained figures, bump `DATA_VERIFIED` at the top
of `app.js`. It feeds the sitemap, the lesson pages and `knowledge.json`.

## License

CC BY-SA 4.0. See `LICENSE`.
