# Joint Regeneration

Landing page script for Joint Regeneration Center of Utah, rendered inside GoHighLevel. GHL holds one line; the content lives here.

GHL Custom JS/HTML element (full-width section, 0 padding):
```html
<div id="joint-regeneration"></div><script src="https://defconskylude.github.io/joint-regeneration/page.js"></script>
```

- **Edit copy:** change `CONFIG` at the top of `page.js`, commit, push. Live in about 10 minutes.
- **Version per ad:** add `?joint=hip`, `?joint=shoulder` or `?joint=hip-shoulder` to the GHL page URL. No value, or an unknown one, shows `defaultJoint`.
- **Add a joint:** copy a block in `CONFIG.joints` and give it a new key.
- **Tracking:** `joint`, UTMs, `fbclid`, `gclid` and `ttclid` are passed to the survey URL. To save the joint on the lead, add a hidden survey field with the query key `joint`.
- **Preview:** `hip-shoulder-lp.html`
