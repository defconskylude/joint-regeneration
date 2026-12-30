# Joint Regeneration

Landing page script for Joint Regeneration Center of Utah, rendered inside GoHighLevel. GHL holds one line; the content lives here.

GHL Custom JS/HTML element (full-width section, 0 padding):
```html
<div id="joint-regeneration"></div><script src="https://defconskylude.github.io/joint-regeneration/page.js"></script>
```

- **Edit copy:** change `CONFIG` at the top of `page.js`, commit, push. Live in about 10 minutes.
- **Headline per ad:** add `?headline=Which+side+is+it+tonight?` to the GHL page URL. `+` and `%20` become spaces. No headline shows `defaultHeadline`. Use `|` to choose where the lavender part starts: `Which+side|is+it+tonight?`
- **Version per ad:** add `?joint=hip`, `?joint=shoulder` or `?joint=hip-shoulder` to the GHL page URL. No value, or an unknown one, shows `defaultJoint`.
- **Add a joint:** copy a block in `CONFIG.joints` and give it a new key.
- **Tracking:** `joint`, UTMs, `fbclid`, `gclid` and `ttclid` are passed to the survey URL. To save the joint on the lead, add a hidden survey field with the query key `joint`.
- **Preview:** `hip-shoulder-lp.html`

## Thank-you page

GHL Custom JS/HTML element on the `/ty` page (full-width section, 0 padding):
```html
<div id="joint-regeneration-ty"></div><script src="https://defconskylude.github.io/joint-regeneration/ty.js"></script>
```

- **Edit copy:** change `CONFIG` at the top of `ty.js`, commit, push.
- **Send leads here:** in the GHL survey's submit settings, redirect to the `/ty` page URL.
- **Preview:** `ty/`

## Listicle: 7 questions

GHL Custom JS/HTML element (full-width section, 0 padding):
```html
<div id="joint-regeneration-listicle"></div><script src="https://defconskylude.github.io/joint-regeneration/listicle.js"></script>
```

- **Headline per ad:** `?headline=Your+headline+here`, same rules as the landing page.
- **Red underline:** put stars around the words, e.g. `?headline=7+Questions+If+Your+Hip+*Wakes+You+Up*`.
- **Change the survey:** paste the new GHL survey link into `CONFIG.surveyUrl`.
- **Question photos:** save two sizes to `img/`, `name.webp` (1200x750) and `name-m.webp` (760x475, phones), then list them in `CONFIG.photos`.
- **Tracking:** the survey URL also gets `lp=listicle`. Add a hidden survey field with the query key `lp` to save it on the lead.
- **Preview:** `7-questions/`

## Visitor tracking

`track.js` sends visits from all three pages to our own collector. Put the collector's address in `API` at the top to turn it on. With no address, nothing is sent.

- **Records:** time on page, sections reached, scroll depth, clicks, mouse resting points, dead and repeated clicks, videos played, survey starts, device, city and ad tags (UTMs).
- **Never records:** IP addresses, cookies, ad click IDs, session recordings, survey answers, or which option someone taps in a `data-private` area.
- **Skip your own visits:** open a page once with `?notrack=1`. Undo with `?notrack=0`. The GHL editor and GitHub previews are never counted.
- **`?heatmap=1`** is used by the dashboard to draw heatmaps on the preview pages.
