/*!
 * Joint Regeneration Center of Utah landing page, loaded by one line in GHL:
 *   <div id="joint-regeneration"></div><script src="https://defconskylude.github.io/joint-regeneration/page.js"></script>
 *
 * Edit the copy in CONFIG, commit and push. GitHub Pages serves the new version within about 10 minutes.
 * Pick a version per ad with ?joint=<key> on the GHL page URL, e.g. ?joint=hip
 * Set the headline per ad with ?headline=Which+side+is+it+tonight?  No headline shows defaultHeadline.
 */
(function () {
  var CONFIG = {
    surveyId: "BbIMmRCN9DJoaI9AHElT",
    defaultHeadline: "Is regenerative therapy for you?",
    cta: "Book Your Consultation",
    plan: "Flexible payment plans available.",
    bullets: [
      "Avoid surgery, opioids and addictive meds",
      "Minimal downtime",
      "Relief in as little as 2–4 weeks",
      "Peak results 3–6 months into your protocol"
    ],
    defaultJoint: "hip-shoulder",
    joints: {
      "hip-shoulder": {
        kicker: "Regenerative Therapy for Hip & Shoulder Pain",
        sub: "When hip or shoulder pain picks the side, nobody sleeps well. Explore your options with a 3-month regenerative therapy program.",
        card: "Find out if regenerative therapy is right for your hip or shoulder."
      },
      "hip": {
        kicker: "Regenerative Therapy for Hip Pain",
        sub: "When hip pain picks the side, nobody sleeps well. Explore your options with a 3-month regenerative therapy program.",
        card: "Find out if regenerative therapy is right for your hip."
      },
      "shoulder": {
        kicker: "Regenerative Therapy for Shoulder Pain",
        sub: "When shoulder pain picks the side, nobody sleeps well. Explore your options with a 3-month regenerative therapy program.",
        card: "Find out if regenerative therapy is right for your shoulder."
      }
    }
  };

  var BASE = "https://defconskylude.github.io/joint-regeneration/";
  var me = document.currentScript;
  if (me && /page\.js/.test(me.src)) BASE = me.src.replace(/page\.js.*$/, "");

  var CHECK = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#7b5ea7\"/><path d=\"M6.8 12.4l3.5 3.5 7-7.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
  var CSS = [
    "#jr-lp,#jr-lp *{box-sizing:border-box}",
    "#jr-lp{font-family:Inter,-apple-system,\"Segoe UI\",sans-serif;color:#fff;line-height:1.5;min-height:100vh;display:flex;flex-direction:column;background:radial-gradient(900px 620px at 88% 45%,rgba(123,94,167,.6),transparent 70%),#0a0020}",
    "#jr-lp a{color:inherit}",
    "#jr-lp h1,#jr-lp h2,#jr-lp p,#jr-lp ul{margin:0;padding:0}",
    "#jr-lp .jr-in{width:100%;max-width:1200px;margin:0 auto;padding-left:24px;padding-right:24px}",
    "#jr-lp .jr-top{display:flex;justify-content:space-between;align-items:center;gap:16px;padding-top:18px;padding-bottom:18px}",
    "#jr-lp .jr-logo{display:block;width:230px;height:auto;border-radius:8px}",
    "#jr-lp .jr-main{flex:1;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:56px;align-items:start;padding-top:12px;padding-bottom:36px}",
    "#jr-lp .jr-kick{font-weight:700;font-size:17px;color:#e0a3ff}",
    "#jr-lp h1{font-weight:900;font-size:clamp(44px,5.6vw,72px);line-height:1.02;letter-spacing:-.04em;margin:10px 0 16px;text-wrap:balance}",
    "#jr-lp h1 span{color:#e0a3ff;display:block}",
    "#jr-lp .jr-sub{font-size:19px;color:rgba(255,255,255,.92);max-width:34em}",
    "#jr-lp ul{list-style:none;margin:22px 0;display:grid;gap:12px}",
    "#jr-lp li{display:flex;gap:12px;font-size:18px;font-weight:600;line-height:1.4}",
    "#jr-lp li svg{flex:none;width:24px;height:24px;margin-top:1px}",
    "#jr-lp .jr-doc{display:flex;align-items:center;gap:14px;font-size:15px}",
    "#jr-lp .jr-doc img{width:64px;height:64px;border-radius:50%;flex:none}",
    "#jr-lp .jr-doc b{display:block;font-size:16px}",
    "#jr-lp .jr-stars{color:#f7d57e;letter-spacing:2px}",
    "#jr-lp .jr-btn{display:block;text-align:center;text-decoration:none;font-weight:800;font-size:18px;padding:17px 20px;border-radius:14px;background:linear-gradient(180deg,#ffeeb5,#e2b968);color:#160a2e!important}",
    "#jr-lp .jr-btn:hover{filter:brightness(1.05)}",
    "#jr-lp a:focus-visible{outline:3px solid #e0a3ff;outline-offset:3px}",
    "#jr-lp .jr-jump{display:none}",
    "#jr-lp .jr-card{background:#fff;color:#111;border-radius:20px;padding:30px;box-shadow:0 24px 60px rgba(0,0,0,.4);scroll-margin-top:16px}",
    "#jr-lp .jr-card h2{font-size:27px;font-weight:800;letter-spacing:-.02em;line-height:1.15;color:#2b1551}",
    "#jr-lp .jr-card>p{margin-top:8px;color:#48484a;font-size:16px}",
    "#jr-lp .jr-plan{margin-top:16px!important;padding-top:14px!important;border-top:1px solid #e9e4f5;font-weight:600;color:#5a3f88!important}",
    "#jr-lp .jr-survey{margin:-24px -26px -50px}",
    "#jr-lp .jr-card h2,#jr-lp .jr-card>p{position:relative;z-index:1}",
    "#jr-lp .jr-survey iframe{width:100%;border:0;display:block}",
    "#jr-lp .jr-foot{background:rgba(0,0,0,.28);font-size:13px;color:rgba(255,255,255,.75)}",
    "#jr-lp .jr-foot .jr-in{padding-top:22px;padding-bottom:26px}",
    "#jr-lp .jr-foot p+p{margin-top:8px}",
    "@media(max-width:860px){",
    "#jr-lp .jr-in{padding-left:20px;padding-right:20px}",
    "#jr-lp .jr-top{padding-top:14px;padding-bottom:14px}",
    "#jr-lp .jr-logo{width:180px}",
    "#jr-lp .jr-main{grid-template-columns:minmax(0,1fr);gap:30px;padding-top:8px}",
    "#jr-lp h1{font-size:clamp(38px,11.6vw,60px)}",
    "#jr-lp .jr-kick{font-size:15px;text-align:center}#jr-lp .jr-sub{font-size:18px}#jr-lp li{font-size:17px}",
    "#jr-lp .jr-jump{display:block;margin-top:20px}",
    "#jr-lp .jr-card{padding:24px 20px}",
    "#jr-lp .jr-survey{margin-left:-20px;margin-right:-20px}",
    "}",
    "#jr-lp h1,#jr-lp h2,#jr-lp p,#jr-lp li,#jr-lp a,#jr-lp b{font-family:inherit;text-transform:none}",
    "#jr-lp h1{color:#fff;text-align:left}",
    "#jr-lp h2{text-align:left}",
    "#jr-lp h1.jr-long{font-size:clamp(34px,calc(2.2vw + 22px),54px);line-height:1.08}",
    "@media(max-width:1024px){#jr-lp .jr-top{justify-content:center}}",
    "#jr-lp p{text-align:left}",
    "#jr-lp .jr-card h2,#jr-lp .jr-card>p{text-align:center}",
    "#jr-lp li{color:#fff}",
    "#jr-lp .jr-foot p{color:rgba(255,255,255,.75);font-size:13px;line-height:1.5}"
  ].join("\n");
  var HTML = [
    "<header class=\"jr-in jr-top\">",
    "<img class=\"jr-logo\" src=\"{{BASE}}img/logo.webp\" alt=\"Joint Regeneration Center of Utah\">",
    "</header>",
    "<main class=\"jr-in jr-main\">",
    "<section>",
    "<p class=\"jr-kick\">{{KICKER}}</p>",
    "<h1 class=\"{{H1CLASS}}\">{{H1}} <span>{{H1B}}</span></h1>",
    "<p class=\"jr-sub\">{{SUB}}</p>",
    "<a class=\"jr-btn jr-jump\" href=\"#jr-book\">{{CTA}}</a>",
    "<ul>{{BULLETS}}</ul>",
    "<div class=\"jr-doc\">",
    "<img src=\"{{BASE}}img/devon.webp\" alt=\"Devon Duplain, PA-C\">",
    "<div><b>Devon Duplain, PA-C</b><span class=\"jr-stars\" aria-hidden=\"true\">★★★★★</span> 4.9 from 106 Google reviews</div>",
    "</div>",
    "</section>",
    "<section class=\"jr-card\" id=\"jr-book\">",
    "<h2>{{CTA}}</h2>",
    "<p>{{CARD}}</p>",
    "<div class=\"jr-survey\">{{SURVEY}}</div>",
    "<p class=\"jr-plan\">{{PLAN}}</p>",
    "</section>",
    "</main>",
    "<footer class=\"jr-foot\"><div class=\"jr-in\">",
    "<p>Joint Regeneration Center of Utah, 6699 S 1300 E, Suite 150, Murray, UT 84121</p>",
    "<p>The treatments offered at this clinic are not approved by the FDA to treat, cure, or prevent any disease or medical condition. Individual results may vary. Consult with our provider to determine if regenerative therapy is appropriate for your condition.</p>",
    "<p>Stem cell notice required by Utah Law (§ 58-1-512): This health care practitioner performs one or more stem cell therapies that have not yet been approved by the United States Food and Drug Administration. You are encouraged to consult with your primary care provider before undergoing a stem cell therapy. <a href=\"https://regenerationutah.com/stem-cell-disclosure\">Full Stem Cell Disclosure</a></p>",
    "</div></footer>"
  ].join("\n");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Turns the URL value into plain text: + and %20 become spaces, even if the ad platform encoded it twice.
  function readHeadline(raw) {
    var s = String(raw || "");
    for (var i = 0; i < 2 && /%[0-9a-f]{2}/i.test(s); i++) {
      try { s = decodeURIComponent(s); } catch (e) { break; }
    }
    s = s.replace(/\+/g, " ").replace(/[^\S\n]+/g, " ").replace(/ ?\n+ ?/g, "\n").trim();
    if (!/[^\s|.,!?-]/.test(s) || /\{\{|\}\}/.test(s)) return CONFIG.defaultHeadline;
    if (s.length > 110) s = s.slice(0, 110).replace(/\s+\S*$/, "");
    return s;
  }

  // First part is white, second part is lavender. A | or line break picks the split; otherwise it's at the first comma, or near the middle.
  function splitHeadline(s) {
    var m = s.match(/^([^|\n]+)[|\n]([\s\S]+)$/);
    if (m) return [m[1].trim(), m[2].replace(/[|\n]+/g, " ").trim()];
    m = s.match(/^([^,.;:]{8,}[,.;:]) (.{4,})$/);
    if (m) return [m[1], m[2]];
    var w = s.replace(/[|\n]+/g, " ").trim().split(" "), cut = 1;
    for (var i = 1; i < w.length; i++) {
      if (w.slice(0, i).join(" ").length <= w.slice(i).join(" ").length) cut = i;
    }
    return [w.slice(0, cut).join(" "), w.slice(cut).join(" ")];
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
    var host = document.getElementById("joint-regeneration");
    if (!host || host.getAttribute("data-ready")) return;
    host.setAttribute("data-ready", "1");

    var params = new URLSearchParams(location.search);
    var asked = (params.get("joint") || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 40);
    var known = Object.prototype.hasOwnProperty.call(CONFIG.joints, asked);
    var c = CONFIG.joints[known ? asked : CONFIG.defaultJoint];

    var headline = splitHeadline(readHeadline(params.get("headline")));

    // the joint and ad tracking go to the survey, so GHL can save them on the lead
    var pass = new URLSearchParams();
    pass.set("joint", asked || CONFIG.defaultJoint);
    params.forEach(function (v, k) {
      if (/^(utm_[a-z_]+|fbclid|gclid|ttclid)$/.test(k)) pass.set(k, v);
    });
    var survey = '<iframe src="https://api.leadconnectorhq.com/widget/survey/' + CONFIG.surveyId + "?" + esc(pass.toString()) +
      '" style="border:none;width:100%;" scrolling="no" id="' + CONFIG.surveyId +
      '" title="survey" data-cookie-consent="true" data-cookie-consent-provider="auto"></iframe>';

    var map = {
      BASE: BASE, SURVEY: survey, KICKER: esc(c.kicker), H1: esc(headline[0]), H1B: esc(headline[1]),
      H1CLASS: headline.join(" ").length > 36 ? "jr-long" : "",
      SUB: esc(c.sub), CARD: esc(c.card), PLAN: esc(CONFIG.plan), CTA: esc(CONFIG.cta),
      BULLETS: CONFIG.bullets.map(function (b) { return "<li>" + CHECK + "<span>" + esc(b) + "</span></li>"; }).join("")
    };

    var font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap";
    document.head.appendChild(font);
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var root = document.createElement("div");
    root.id = "jr-lp";
    root.innerHTML = HTML.replace(/\{\{(\w+)\}\}/g, function (_, k) { return map[k]; });
    host.innerHTML = "";
    host.appendChild(root);
    fullBleed(host);

    var s = document.createElement("script");
    s.src = "https://link.msgsndr.com/js/form_embed.js";
    document.body.appendChild(s);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
