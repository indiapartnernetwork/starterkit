# Building a Starter Kit

One command, `node build.cjs`, joins the parts in this folder into two things:

- `../../docs/<id>/`: the kit's folder on the shared Starter Kit site. English is at the root of the folder and Hindi is in `hi/`. Each page is one self-contained HTML file.
- `starter-kit.html`: one file with every language, for WhatsApp and pen drives.

If anything still needs doing, the build lists it at the end. Do not publish until that list is gone.

| File | What it holds |
| --- | --- |
| `content.cjs` | Every word on the page, one block per language, in the same shape. Most work on a new kit happens here. |
| `kit.json` | The site's address, the kit's `id` (also its folder name on the site), last review date, languages and the sources search engines are told about. |
| `view.js` | The page's HTML, shared by all kits. |
| `page.html` | The styles and behaviour shared by all kits. |
| `art.js` | The drawings for the Overview chain and the video. |
| `film` under `video` in `content.cjs` | Optional. The film's YouTube `id`, its length and the words on screen. The live page then plays it from YouTube in place of the narrated scenes, with `assets/film-<language>.webp` as the picture before it starts. The offline copy keeps the narrated scenes. Allow embedding on YouTube. |
| `summary` under `learn` in `content.cjs` | Optional. The Summary tab in Learn: the topic in one picture, with real text that can be translated. The drawings are `assets/summary-<language>-<step>.webp` (324 by 214, on white), with `-left` and `-right` beside the title (82 and 105 by 110) and `-lens` (110 by 88). The "Save as picture" button draws the tall version on the person's own device. |
| `assets/` | IPN logo, organisation logos, fonts, preview images, narration and its timings. |
| `build.cjs` | Joins everything. It needs only Node. |
| `test.cjs` | Opens every page offline on desktop and phone widths and clicks through it, then reads it with scripts off: `node test.cjs` (needs Playwright). |
| `make-previews.cjs` | Draws the picture shown when someone shares the link (needs Playwright). |
| `narrate.py` | Records the video narration for one language. The top of the file says what to install. |
| `make-video.cjs` | Saves the video as an MP4: `node make-video.cjs en` (needs Playwright and ffmpeg). |

The "Ask a question" box in Get Help is the `ask` block under `help`. It is not AI: it compares what people type with about 20 questions written in advance and shows the closest answer, so it works offline. Each question carries other ways people ask the same thing. When a real question gets no answer or the wrong one, add its wording there. `filler` lists the words to ignore. Get Help has a tab each for People, Organisations and the box, in that order. Leave `ask` out and it has the first two only.

## Putting it online

All kits share one GitHub repository and one address, `starterkit.indiapartnernetwork.org`, with a folder for each kit.

1. In `content.cjs`, fill in every language. To credit a reviewer under the article, put their name in `who` under `review`; while it is empty, only the date shows. To add an expert quote, put `['quote','The words','Name, role, organisation']` among the paragraphs of a lesson.
2. In `kit.json`, set `live` to `true`. Saved copies then find the other language on the website.
3. Run `build.cjs` and `test.cjs` here, then `node build-site.cjs` in `../../site-source`. That second build reads every kit in `../../docs` and writes the list of kits, the sitemap, `robots.txt` and the `CNAME` file GitHub Pages needs.
4. Commit the changes to `main`. GitHub Pages publishes the `docs` folder. The first-time setup is in the README at the top of the repository.
5. The first time only, add the address to Google Search Console and submit `sitemap.xml`. Link to each kit from the IPN topic hub.

At each review, change `updated` in `kit.json` and run both builds. The page, the sitemap and search engines all read the date from there.

## Making the next kit

1. Copy this folder and rewrite `content.cjs` and `kit.json`. Keep the same shape in every language, and give each kit its own `id`, or their quiz answers mix.
2. Write `seo.title` as the question people type, and `seo.desc` in about 150 characters. Word the lesson headings the way people ask.
3. Delete the `apply` block if the topic has no app. The tab then disappears and the section count updates itself.
4. Redraw the scenes in `art.js` for the new running example. This is the largest job after the writing.
5. Run `narrate.py` for each language, because the video follows the narration timings.
6. In `page.html`, change the assessment link on the quiz results, which still belongs to Theory of Change.
7. For new organisations, add each logo to `assets/` as `org-<name>.png`, where `<name>` is the end of the IPN Directory address after `hp_listing=`.
8. Run `build.cjs`, `make-previews.cjs`, `build.cjs` again, `test.cjs`, then `../../site-source/build-site.cjs`. The new kit appears in the list and the sitemap by itself.

To add a language, add its block to `content.cjs` and export it, add it to `languages` in `kit.json`, record its narration (add its voice in `narrate.py`), and add a font in `build.cjs` if the script is new.
