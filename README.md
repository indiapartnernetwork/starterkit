# IPN Starter Kits

Free kits from India Partner Network that help NGOs learn a topic, test what they know, put it to use and find expert help. This repository holds the website at `starterkit.indiapartnernetwork.org`.

| Folder | What it holds |
| --- | --- |
| `docs/` | The finished website, which GitHub Pages publishes. The builds write it, so do not edit it by hand. The one exception is the `google….html` file, which proves to Google Search Console that IPN owns the site. Keep it there. |
| `template/` | The design, fonts, build, tests and narration script that every kit shares. A change here reaches every kit the next time it is built. |
| `kits/` | What is special to each kit: its words, drawings, organisation logos and narration. One folder per kit. |
| `analytics/` | What the live site tells IPN's Amplitude project, and a test for it. See its README. |
| `site-source/` | The parts of the front page that lists the kits: its words in each language (`words.cjs`), layout (`home.html`) and an icon for each kit (`icons/`). The header and footer copy www.indiapartnernetwork.org, so update them here when they change there. |

## Kits

| Kit | Address |
| --- | --- |
| Theory of Change | `/theory-of-change/` in English, `/theory-of-change/hi/` in Hindi |
| Data Protection (DPDP) | `/dpdp/` in English, `/dpdp/hi/` in Hindi |

## Changing a kit

You need Node. The tests also need Playwright.

```
node template/build.cjs theory-of-change
node template/test.cjs theory-of-change
cd site-source
node build-site.cjs
node test-site.cjs
cd ..
node analytics/test.cjs
```

If the front page's heading or its four points change, run `node make-previews.cjs` and then `node build-site.cjs` again, so that the picture shown with shared links matches.

A new kit also needs an icon in `site-source/icons/`, named after its folder.

Kits are made and changed with the Starter Kit skill for Claude. `kit.json` records the version used: see [`template/README.md`](template/README.md).

Commit the changed files, including `docs/`, to `main`. [`template/README.md`](template/README.md) explains each file, and how to make a new kit. After a change in `template/`, build and test every kit.

## First-time setup

1. In Settings > Pages, choose "Deploy from a branch", then the `main` branch and the `/docs` folder. GitHub needs the repository to be public, or the organisation to be on a paid plan.
2. On the same page, set the custom domain to `starterkit.indiapartnernetwork.org`. Do this before the next step, so that nobody else can claim the address.
3. In the DNS for `indiapartnernetwork.org`, add a `CNAME` record: name `starterkit`, value `indiapartnernetwork.github.io`. Tick "Enforce HTTPS" in Settings > Pages once GitHub allows it, which can take up to a day.
4. Add the address to Google Search Console and submit `sitemap.xml`.
