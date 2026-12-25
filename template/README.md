# Building a Starter Kit

Every kit is this shared template plus its own folder in `../kits/`. Run the commands from the top of the repository and give the kit's folder name:

```
node template/build.cjs theory-of-change
```

The build joins the parts into two things:

- `docs/<id>/`: the kit's folder on the website. English is at the root of the folder and Hindi is in `hi/`. Each page is one self-contained HTML file.
- `kits/<id>/starter-kit.html`: one file with every language, used only by the tests, the preview pictures and the video script. It is not kept in the repository and is not given to anyone, because offline copies were dropped on 25 December 2026.

If anything still needs doing, the build lists it at the end. Clear the list before you publish, or decide that you can live with what is on it.

The tabs are always Overview, Learn, Assess, Apply and Get Help, in that order. Assess comes before Apply since 23 December 2026, so that people check what they know before they use it. A topic with no app has no Apply tab.

## Shared by every kit, in this folder

| File | What it does |
| --- | --- |
| `page.html` | The styles and behaviour of the page. |
| `view.js` | The page's HTML. |
| `shared-words.json` | The words that are the same in every kit, such as the line under Learn. The build stops if a kit's own words differ from them. To change one, change it here and in every kit. |
| `assets/` | The IPN logo and the fonts. |
| `build.cjs` | Joins everything. It needs only Node. |
| `test.cjs` | Opens every page offline on desktop and phone widths and clicks through it, then reads it with scripts off (needs Playwright). |
| `make-previews.cjs` | Draws the picture shown when someone shares the link (needs Playwright). |
| `narrate.py` | Records the video narration for one language. The top of the file says what to install. |
| `make-video.cjs` | Saves the video as an MP4: `node template/make-video.cjs <id> en` (needs Playwright and ffmpeg). |

## Special to each kit, in `kits/<id>/`

| File | What it holds |
| --- | --- |
| `content.cjs` | Every word on the page, one block per language, in the same shape. Most work on a new kit happens here. |
| `kit.json` | The site's address, the kit's `id` (also its folder name), last review date, languages and the sources search engines are told about. |
| `art.js` | The drawings for the Overview chain and the video. |
| `assets/` | Organisation logos, preview images, narration and its timings. |

## Making a new kit

1. Copy the kit folder closest to your topic and give it a new name. Use the same name as the `id` in `kit.json`.
2. Rewrite `content.cjs`. Write it in English first. Translate only after the product lead has reviewed the English, because every later change has to be made in each language. Keep the same shape in every language. Write `seo.title` as the question people type, and `seo.desc` in about 150 characters. Word the lesson headings the way people ask.
3. In `apply`, describe the app for the topic. If its link is not ready, leave `url` empty: the button turns grey and shows the `soon` text. If the topic has no app, delete the `apply` block and the tab disappears.
4. If the topic has its own assessment, put its words and link in `org` under `assess`. Otherwise leave `org` out.
5. Redraw the scenes in `art.js` for the new running example. This is the largest job after the writing.
6. For new organisations, add each logo to the kit's `assets/` as `org-<name>.png`, where `<name>` is the end of the IPN Directory address after `hp_listing=`.
7. Run `python3 template/narrate.py <id> <language> <model folder>` for each language, because the video follows the narration timings.
8. Run `build.cjs`, `make-previews.cjs`, `build.cjs` again, then `test.cjs`.
9. Add an icon named `<id>.svg` to `site-source/icons/`, then run `build-site.cjs` and `test-site.cjs` there. The new kit appears in the list and the sitemap by itself.
10. Add the kit to the table in the README at the top of the repository.

The "Ask a question" box in Get Help is the `ask` block under `help`. It is not AI: it compares what people type with about 20 questions written in advance and shows the closest answer, so it works offline. Each question carries other ways people ask the same thing. When a real question gets no answer or the wrong one, add its wording there. `filler` lists the words to ignore. Get Help has a tab each for People, Organisations and the box, in that order. Leave `ask` out, or `people`, and that tab is not there. A kit without `people` should not mention `{people}` in `none`.

These points are the same in every kit. The template takes care of the first two, and the rest go in `content.cjs`:

- Get Help has its three tabs (two if `people` is left out, as in `dpdp`), and Learn has Read, Watch and More, with Summary before More where a kit has one.
- The blue band is as tall in Learn, Assess, Apply and Get Help as the tallest of the four needs. Keep each `p` under `learn`, `assess`, `apply` and `help` to about 110 characters, so that the band stays short on phones.
- The sections of the article start closed and open independently. The button above them opens or closes them all; its two labels are `fold` under `learn`.
- The quiz has a "Start again" button from the first answer onwards, at the top right of each question and in the result. It clears every answer and goes back to the first question. Its label is `again` under `assess`.
- `p` under `learn` reads "Read the article, watch the short video, and explore further using the links shared." It is in `shared-words.json`, with the other wording that never changes.
- The People and Organisations tabs each have their own link to the IPN Directory: the third item in `people`, and the fourth in `orgs`. In the address, `_category=90` lists independent consultants and `_category=89` lists organisations.
- The lesson on how to do the task ends with a line that links to `#apply`. In the question box, put `apply` in the same field as the lesson to add that line to an answer.

To give a kit the Summary tab in Learn, add `summary` between `watch` and `more` in `tabs`, and a `summary` block under `learn`, as in the English `theory-of-change`. It holds the topic in one picture: a question, the steps, one thing to test or remember (shown after `outputs`, or after the step named in `after`), a closing line and the button's label. The words are real text, so they can be translated. The drawings are files in `assets/`: `summary-<language>-<step>.webp` for each step (324 by 214, on white), `summary-<language>-left.webp` and `-right.webp` beside the title (82 and 105 by 110), and `-lens.webp` (110 by 88). "Save as picture" draws the tall version on the person's own device. A language without a `summary` has no such tab.

To play a film from YouTube in the Watch tab instead of the narrated scenes, add a `film` block under `video` in that language, as in the English `theory-of-change`: the YouTube `id`, the length in `seconds`, a `title` and the `words` on screen. Save the picture shown before it starts as `assets/film-<language>.webp` (1280 by 720), and allow embedding on YouTube. YouTube is contacted only when someone presses play. A language without a `film`, or with an empty `id`, keeps the narrated scenes.

To credit a reviewer under the article, put their name in `who` under `review`. While it is empty, only the date shows.

To add a language, add its block to `content.cjs` and export it, add it to `languages` in `kit.json`, record its narration (add its voice in `narrate.py`), and add a font in `build.cjs` if the script is new.

## Publishing

Commit the changes, including `docs/`, to `main`. GitHub Pages publishes the `docs` folder within a few minutes. Then link to the kit from the IPN topic hub.

At each review, change `updated` in `kit.json` and run both builds. The page, the sitemap and search engines all read the date from there.
