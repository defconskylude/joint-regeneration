/*!
 * Joint Regeneration Center of Utah thank-you page, loaded by one line in GHL:
 *   <div id="joint-regeneration-ty"></div><script src="https://defconskylude.github.io/joint-regeneration/ty.js"></script>
 *
 * Edit the copy in CONFIG, commit and push. GitHub Pages serves the new version within about 10 minutes.
 */
(function () {
  var CONFIG = {
    kicker: "Joint Regeneration Center of Utah",
    h1: ["Thank you.", "Your request is in."],
    sub: "Our team will reach out within one business day to set up your consultation, on Zoom or in person. Keep an eye on your phone and email.",
    nextTitle: "What Happens Next",
    steps: [
      ["We contact you", "We’ll answer your first questions and find a time that works for you."],
      ["You meet your provider", "Go over your history, imaging and goals. Your visit won’t be rushed."],
      ["You get a clear plan", "You’ll know your options, your next steps and your payment choices."]
    ],
    hours: "Our team is in Monday to Friday, 9 AM to 5 PM.",
    prepTitle: "Get ready for your consultation",
    prep: [
      "Gather any MRIs, X-rays and surgical reports",
      "Write down your questions",
      "Invite your spouse or partner to join you",
      "Bring a photo ID if you’re coming in person"
    ],
    videosTitle: "Hear From Our Patients",
    videos: [
      { vimeo: "1069072200", name: "Howard", about: "Knee pain" },
      { vimeo: "1062987712", name: "Amy", about: "Thumb pain" }
    ],
    videosNote: "Individual results may vary."
  };

  var BASE = "https://defconskylude.github.io/joint-regeneration/";
  var me = document.currentScript;
  if (me && /ty\.js/.test(me.src)) BASE = me.src.replace(/ty\.js.*$/, "");

  var CHECK = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#ff7a00\"/><path d=\"M6.8 12.4l3.5 3.5 7-7.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
  var CSS = [
    "#jr-ty,#jr-ty *{box-sizing:border-box}",
    "#jr-ty{font-family:Inter,-apple-system,\"Segoe UI\",sans-serif;color:#fff;line-height:1.5;min-height:100vh;display:flex;flex-direction:column;background:radial-gradient(900px 620px at 88% 45%,rgba(123,94,167,.6),transparent 70%),#0a0020}",
    "#jr-ty h1,#jr-ty h2,#jr-ty h3,#jr-ty p,#jr-ty ul,#jr-ty ol,#jr-ty li{margin:0;padding:0;font-family:inherit;text-transform:none;text-align:left}",
    "#jr-ty ul,#jr-ty ol{list-style:none;display:grid}",
    "#jr-ty .jr-in{width:100%;max-width:1200px;margin:0 auto;padding-left:24px;padding-right:24px}",
    "#jr-ty .jr-main{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:56px;align-items:start;padding-top:40px;padding-bottom:36px}",
    "#jr-ty .jr-kick{font-weight:700;font-size:17px;color:#fff}",
    "#jr-ty h1{font-weight:900;font-size:clamp(44px,5.6vw,72px);line-height:1.02;letter-spacing:-.04em;margin:10px 0 16px;color:#fff;text-wrap:balance}",
    "#jr-ty h1 span{color:#e0a3ff;display:block}",
    "#jr-ty .jr-sub{font-size:19px;color:rgba(255,255,255,.92);max-width:34em}",
    "#jr-ty .jr-prep{margin:28px 0 26px}",
    "#jr-ty .jr-prep h2{font-size:21px;font-weight:800;line-height:1.25;letter-spacing:-.01em;color:#fff;margin-bottom:14px}",
    "#jr-ty .jr-prep ul{gap:12px}",
    "#jr-ty .jr-prep li{display:flex;gap:12px;font-size:18px;font-weight:600;line-height:1.4;color:#fff}",
    "#jr-ty .jr-prep svg{flex:none;width:24px;height:24px;margin-top:1px}",
    "#jr-ty .jr-doc{display:flex;align-items:center;gap:14px;font-size:15px}",
    "#jr-ty .jr-doc img{width:64px;height:64px;border-radius:50%;flex:none}",
    "#jr-ty .jr-doc b{display:block;font-size:16px}",
    "#jr-ty .jr-stars{color:#f7d57e;letter-spacing:2px}",
    "#jr-ty .jr-card{background:#fff;color:#111;border-radius:20px;padding:30px;box-shadow:0 24px 60px rgba(0,0,0,.4)}",
    "#jr-ty .jr-card h2{font-size:27px;font-weight:800;letter-spacing:-.02em;line-height:1.15;color:#2b1551;text-align:center}",
    "#jr-ty .jr-card ol{gap:22px;margin-top:24px}",
    "#jr-ty .jr-card li{display:flex;gap:14px}",
    "#jr-ty .jr-num{flex:none;width:36px;height:36px;border-radius:50%;background:#5a3f88;color:#fff;font-weight:800;font-size:17px;display:flex;align-items:center;justify-content:center}",
    "#jr-ty .jr-card h3{font-size:18px;font-weight:700;line-height:1.3;color:#2b1551;padding-top:6px}",
    "#jr-ty .jr-card li p{margin-top:4px;font-size:16px;line-height:1.5;color:#48484a}",
    "#jr-ty .jr-hours{margin-top:24px;padding-top:16px;border-top:1px solid #e9e4f5;font-size:16px;font-weight:600;color:#5a3f88;text-align:center;text-wrap:balance}",
    "#jr-ty .jr-videos{flex:1;padding-top:8px;padding-bottom:44px}",
    "#jr-ty .jr-videos h2{font-size:30px;font-weight:800;letter-spacing:-.02em;line-height:1.2;color:#fff;text-align:center}",
    "#jr-ty .jr-vids{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;margin-top:22px}",
    "#jr-ty .jr-frame{position:relative;width:100%;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#1a0f33}",
    "#jr-ty .jr-frame iframe{position:absolute;top:0;left:0;width:100%;height:100%;border:0;display:block}",
    "#jr-ty .jr-vids p{margin-top:12px;font-size:16px;color:rgba(255,255,255,.92);text-align:center}",
    "#jr-ty .jr-vids b{font-weight:800;color:#fff}",
    "#jr-ty .jr-note{margin-top:18px;font-size:14px;color:rgba(255,255,255,.75);text-align:center}",
    "#jr-ty .jr-foot{background:rgba(0,0,0,.28)}",
    "#jr-ty .jr-foot .jr-in{padding-top:22px;padding-bottom:26px}",
    "#jr-ty .jr-foot p{color:rgba(255,255,255,.75);font-size:13px;line-height:1.5}",
    "#jr-ty .jr-foot p+p{margin-top:8px}",
    "#jr-ty a{color:inherit}",
    "#jr-ty a:focus-visible{outline:3px solid #e0a3ff;outline-offset:3px}",
    "@media(max-width:860px){",
    "#jr-ty .jr-in{padding-left:20px;padding-right:20px}",
    "#jr-ty .jr-main{display:flex;flex-direction:column;align-items:stretch;gap:0;padding-top:24px}",
    "#jr-ty .jr-copy{display:contents}",
    "#jr-ty .jr-card{order:1;margin-top:24px;padding:24px 20px}#jr-ty .jr-prep{order:2}#jr-ty .jr-doc{order:3}",
    "#jr-ty .jr-videos{padding-top:4px;padding-bottom:36px}#jr-ty .jr-videos h2{font-size:26px}#jr-ty .jr-vids{grid-template-columns:minmax(0,1fr);gap:24px}",
    "#jr-ty h1{font-size:clamp(32px,10.4vw,60px)}",
    "#jr-ty .jr-kick{font-size:15px;text-align:center}#jr-ty .jr-sub{font-size:18px}#jr-ty .jr-prep li{font-size:17px}",
    "}"
  ].join("\n");
  var HTML = [
    "<main class=\"jr-in jr-main\">",
    "<section class=\"jr-copy\">",
    "<p class=\"jr-kick\">{{KICKER}}</p>",
    "<h1>{{H1}} <span>{{H1B}}</span></h1>",
    "<p class=\"jr-sub\">{{SUB}}</p>",
    "<div class=\"jr-prep\"><h2>{{PREPTITLE}}</h2><ul>{{PREP}}</ul></div>",
    "<div class=\"jr-doc\">",
    "<img src=\"{{BASE}}img/devon.webp\" alt=\"Devon Duplain, PA-C\">",
    "<div><b>Devon Duplain, PA-C</b><span class=\"jr-stars\" aria-hidden=\"true\">★★★★★</span> 4.9 from 106 Google reviews</div>",
    "</div>",
    "</section>",
    "<section class=\"jr-card\">",
    "<h2>{{NEXTTITLE}}</h2>",
    "<ol>{{STEPS}}</ol>",
    "<p class=\"jr-hours\">{{HOURS}}</p>",
    "</section>",
    "</main>",
    "<section class=\"jr-in jr-videos\">",
    "<h2>{{VIDEOSTITLE}}</h2>",
    "<div class=\"jr-vids\">{{VIDEOS}}</div>",
    "<p class=\"jr-note\">{{VIDEOSNOTE}}</p>",
    "</section>",
    "<footer class=\"jr-foot\"><div class=\"jr-in\">",
    "<p>Joint Regeneration Center of Utah, 6699 S 1300 E, Suite 150, Murray, UT 84121</p>",
    "<p>The treatments offered at this clinic are not approved by the FDA to treat, cure, or prevent any disease or medical condition. Individual results may vary. Consult with our provider to determine if regenerative therapy is appropriate for your condition.</p>",
    "<p>Stem cell notice required by Utah Law (§ 58-1-512): This health care practitioner performs one or more stem cell therapies that have not yet been approved by the United States Food and Drug Administration. You are encouraged to consult with your primary care provider before undergoing a stem cell therapy. <a href=\"https://regenerationutah.com/stem-cell-disclosure\">Full Stem Cell Disclosure</a></p>",
    "</div></footer>"
  ].join("\n");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // GHL wraps custom code in padded, max-width boxes. Clear them so the page runs edge to edge.
  function fullBleed(host) {
    var full = {
      "padding": "0", "margin": "0", "border": "0", "border-radius": "0", "box-shadow": "none",
      "width": "100%", "max-width": "none", "min-width": "0", "background": "#0a0020"
    };
    for (var el = host; el && el !== document.documentElement; el = el.parentElement) {
      for (var k in full) el.style.setProperty(k, full[k], "important");
      if (el !== document.body && el.parentElement && /flex/.test(getComputedStyle(el.parentElement).display)) {
        el.style.setProperty("flex", "1 1 100%", "important");
      }
    }
    document.documentElement.style.setProperty("background", "#0a0020", "important");
  }

  function mount() {
    var host = document.getElementById("joint-regeneration-ty");
    if (!host || host.getAttribute("data-ready")) return;
    host.setAttribute("data-ready", "1");

    var map = {
      BASE: BASE, KICKER: esc(CONFIG.kicker), H1: esc(CONFIG.h1[0]), H1B: esc(CONFIG.h1[1]), SUB: esc(CONFIG.sub),
      NEXTTITLE: esc(CONFIG.nextTitle), HOURS: esc(CONFIG.hours), PREPTITLE: esc(CONFIG.prepTitle),
      STEPS: CONFIG.steps.map(function (s, i) {
        return "<li><span class=\"jr-num\" aria-hidden=\"true\">" + (i + 1) + "</span><div><h3>" + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></div></li>";
      }).join(""),
      VIDEOSTITLE: esc(CONFIG.videosTitle), VIDEOSNOTE: esc(CONFIG.videosNote),
      VIDEOS: CONFIG.videos.map(function (v) {
        return "<div><div class=\"jr-frame\"><iframe src=\"https://player.vimeo.com/video/" + esc(v.vimeo) + "?dnt=1&amp;title=0&amp;byline=0&amp;portrait=0\" title=\"" + esc(v.name + ", " + v.about) +
          "\" loading=\"lazy\" allow=\"fullscreen; picture-in-picture; encrypted-media\" allowfullscreen></iframe></div><p><b>" + esc(v.name) + "</b>, " + esc(v.about.toLowerCase()) + "</p></div>";
      }).join(""),
      PREP: CONFIG.prep.map(function (b) { return "<li>" + CHECK + "<span>" + esc(b) + "</span></li>"; }).join("")
    };

    var font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap";
    document.head.appendChild(font);
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var root = document.createElement("div");
    root.id = "jr-ty";
    root.innerHTML = HTML.replace(/\{\{(\w+)\}\}/g, function (_, k) { return map[k]; });
    host.innerHTML = "";
    host.appendChild(root);
    fullBleed(host);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
