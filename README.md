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
- **Question photos:** save two sizes to `img/`, `name.webp` (1200x750) and `name-m.webp` (760x475, phones), then list them in `CONFIG.photos`.
- **Tracking:** the survey URL also gets `lp=listicle`. Add a hidden survey field with the query key `lp` to save it on the lead.
- **Preview:** `7-questions/`

## Visitor tracking

`track.js` sends visits from all three pages to PostHog. Paste the project token into `TOKEN` at the top to turn it on. With no token, nothing loads.

- **Not Microsoft Clarity or Hotjar:** Clarity's terms rule out health care content, and Hotjar is reported not to sign a HIPAA agreement.
- **Privacy:** no cookies, visitor profiles, session recordings or survey answers. Ad click IDs and the `joint` tag are masked.
- **PostHog settings:** turn on "Enable cookieless tracking" (events are dropped without it), set IP data capture to discard, and list the three page URLs under Heatmap capture URLs.
- **Events:** `section_reached`, `section_time`, `scroll_depth`, `page_hidden` (last section seen), `button_clicked`, `video_played`, `tap_list_used`, `survey_started`, `lead_thank_you_page`.
- **Skip your own visits:** open a page once with `?notrack=1`. Undo with `?notrack=0`. The GHL editor and GitHub previews are never counted.
