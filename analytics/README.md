# Counting use

The live site sends these events to the same Amplitude project as www.indiapartnernetwork.org, with the same settings, so one visitor is recognised on both sites.

| Event | When | Details sent |
| --- | --- | --- |
| `[Amplitude] IPN Page Viewed` | A page opens. IPN's site uses the same event. | `page_type`: `starter_kit`, or `starter_kit_list` for the front page |
| `Starter Kit Section Opened` | Someone moves to another tab | `section`; for Learn, also `format`; for Get Help, also `help_tab` |
| `Starter Kit Format Opened` | Someone switches between Read, Watch and More | `format` |
| `Starter Kit Video Played` | The video starts, once per visit to the page | |
| `Starter Kit Quiz Finished` | Someone reaches the quiz result | |
| `Starter Kit App Opened` | Someone opens the app in Apply | `app_url` |
| `Starter Kit Help Tab Opened` | Someone switches between the tabs in Get Help | `help_tab`: `people`, `organisations` or `ask` |
| `Starter Kit Question Asked` | Someone sends a question in the question box, each time | |
| `Starter Kit Directory Opened` | Someone follows a link in Get Help | `link_type`: `consultant`, `organisation` or `directory_button` |

Every event also carries `language` and, inside a kit, `kit`. Amplitude adds its own page views, sessions and traffic sources.

- Quiz answers and scores are never sent. Neither is what people type in the question box, or which answer they got. Do not add Amplitude's Session Replay here, because it would record them.
- Only `starterkit.indiapartnernetwork.org` counts anything. Saved copies, `starter-kit.html` and test servers do not.
- If Amplitude is blocked, the pages work as usual.

| File | What it does |
| --- | --- |
| `loader.html` | The few lines each live page carries. |
| `analytics.js` | The settings and events. `build-site.cjs` joins it to Amplitude's code as `docs/analytics.js`, so a change here needs only that build. |
| `amplitude-*.min.js` | Amplitude's browser code, from the npm package `@amplitude/analytics-browser`. To update it, replace this file and keep only one. |
| `test.cjs` | Checks every event without sending any: `node analytics/test.cjs` (needs Playwright). |

To report something new from a kit, call `tell('Name')` in `page.html`.
