# Building a Starter Kit

Every kit is this shared template plus its own folder in `../kits/`. Run the commands from the top of the repository and give the kit's folder name:

```
node template/build.cjs theory-of-change
```

The build joins the parts into two things:

- `docs/<id>/`: the kit's folder on the website. English is at the root of the folder and Hindi is in `hi/`. Each page is one self-contained HTML file.
- `kits/<id>/starter-kit.html`: one file with every language, used only by the tests, the preview pictures and the video script. It is not kept in the repository and is not given to anyone, because offline copies were dropped on 25 December 2026.

To make a file that someone can review, name the language too: `node template/build.cjs <id> en`. This makes `kits/<id>/review-en.html`, one page to download and open, and leaves `docs/` alone. It works before a kit or a language is on the site.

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
| `narrate.py` | Records a computer voice for the older narrated scenes, or for a film in a language that keeps a voice. The top of the file says what to install. |
| `make-video.cjs` | Saves the older narrated scenes as an MP4: `node template/make-video.cjs <id> en` (needs Playwright and ffmpeg). |

## Special to each kit, in `kits/<id>/`

| File | What it holds |
| --- | --- |
| `content.cjs` | Every word on the page, one block per language, in the same shape. Most work on a new kit happens here. |
| `kit.json` | The site's address, the kit's `id` (also its folder name), last review date, languages, the sources search engines are told about, and the version of the Starter Kit skill that made or changed it. |
| `art.js` | The drawings for the Overview chain (`heroArt`) and beside the app in Apply (`applyArt`). Older kits also draw their narrated scenes here (`videoArt`), and use the fourth one in Apply. |
| `assets/` | Organisation logos, preview images, the picture shown before each film and the Summary drawings. Older kits also have narration and its timings. |

## Making a new kit

1. Copy the kit folder closest to your topic and give it a new name. Use short, plain words, because the name is also the web address, and it should not change once the kit is live. Empty the copy's `assets/`, except for the logos of organisations that stay. In `kit.json`, change every field: the `id` (the same as the folder), `updated`, `subject`, `citations` and `skill`, and list only `en` under `languages` until the English is approved.
2. Rewrite `content.cjs`. Write it in English first. Translate only after the product lead has reviewed the English, because every later change has to be made in each language. Keep the same shape in every language. Write `seo.title` as the question people type, and `seo.desc` in about 150 characters. Word the lesson headings the way people ask.
3. In `apply`, describe the app for the topic. If its link is not ready, leave `url` empty: the button turns grey and shows the `soon` text. If the topic has no app, delete the `apply` block and every link to `#apply`, and the tab disappears.
4. If the topic has its own assessment, put its words and link in `org` under `assess`. Otherwise leave `org` out.
5. Redraw `heroArt` and `applyArt` in `art.js` for the new running example, and delete `videoArt`.
6. For new organisations, add each logo to the kit's `assets/` as `org-<name>.png`, where `<name>` is the end of the IPN Directory address after `hp_listing=`.
7. Describe the film in a `film` block under `video`, and delete `scenes` and `art`. Leave `id` empty until the film is on YouTube: until then the Watch tab says that it is still to come. See “Films” below.
8. Run `build.cjs`, `make-previews.cjs`, `build.cjs` again, then `test.cjs`. The Summary shows empty frames until its drawings are ready.
9. Make the review file: `node template/build.cjs <id> en`.

Stop here until the kit is approved. The build has put it in `docs/`, where the tests need it, so do not commit yet: once `docs/<id>/` is on `main`, the kit is live. The next steps publish it.

10. Add an icon named `<id>.svg` to `site-source/icons/`, then run `build-site.cjs` and `test-site.cjs` there. The new kit appears in the list and the sitemap by itself.
11. Add the kit to the table in the README at the top of the repository.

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

### Films

The Watch tab plays a film from YouTube. It needs a `film` block under `video` in that language, as in the English `theory-of-change`: the YouTube `id`, the length in `seconds`, a `title` and the `words` on screen. Save the picture shown before it starts as `assets/film-<language>.webp` (1280 by 720), and allow embedding on YouTube. YouTube is contacted only when someone presses play. The first kits had narrated scenes instead, and a language that has them (`assets/<language>-v.json`) shows them when its `film` is missing or has no `id`.

### Reviewer

To credit a reviewer under the article, put their name in `who` under `review`. While it is empty, only the date shows.

### Languages

To review a new language before it goes on the site, add its block to `content.cjs` and export it, leave it out of `kit.json`, and make its review file. A language can borrow a film (`still` names the language whose picture to show, and `note` tells readers which language the film is in and opens a translation of its words) and the Summary drawings of another (`art` under `summary`).

To add a language, add its block to `content.cjs` and export it, add it to `languages` in `kit.json`, give it a film of its own or borrow one, and add a font in `build.cjs` if the script is new.

## The version of the skill

Kits are made and changed with the Starter Kit skill for Claude, which has a version number. `kit.json` records which version was used:

```
"skill": { "created": "1.0", "updated": "1.2" }
```

`created` never changes. `updated` is the version that last changed the kit. A kit from before the skill has no `created`, and no `skill` at all until the skill is first used on it. The build puts the record in the source of every page, as `<meta name="starter-kit-skill">`, and prints it. Visitors do not see it.

## Design decisions

The design follows the India Partner Network Design System. The code is the exact record. These are the choices behind it, so that nobody undoes them by accident.

- **Text** is 17px, slightly larger than in the design system, for easier reading on phones. Headings on the blue band are Merriweather, extra bold. Everything else is Rubik, with Noto Sans Devanagari for Hindi and Marathi.
- **Colours** are set at the top of `page.html`: blue for buttons, links and headings, a slightly brighter blue for the band and the active tab, orange as an accent, and off-white behind white cards.
- **Header:** the IPN logo, a thin divider, then "Starter Kit" as a link to the list of kits, with a small question mark that explains what a kit is. The language menu is at the right.
- **Main tabs** look like folder tabs and stay in view. An orange arrow points to them until someone opens another section. The tabs inside Learn and Get Help are rounded buttons with icons, so that they look different.
- **The Summary** has drawings as pictures and words as real text, so that it can be translated and read on a phone.
- **Tried and removed:** the comic, the audio guide, the footer, the "save this page" button, the "opens in a new tab" note, offline copies, a named reviewer, an expert quote, suggestions on what to ask a consultant, and any claim that a kit takes 15 minutes.

## Publishing

This repository is public, and a kit is on the site as soon as its `docs/` folder is on `main`. Keep a kit that is not approved out of every branch here, and keep its brief (`brief.md`) out for good.

Commit the changes, including `docs/`, to `main`. GitHub Pages publishes the `docs` folder within a few minutes. Then link to the kit from the IPN topic hub.

At each review, change `updated` in `kit.json` and run both builds. The page, the sitemap and search engines all read the date from there.
