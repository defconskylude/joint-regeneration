/*!
 * Joint Regeneration Center of Utah thank-you page, loaded by one line in GHL:
 *   <div id="joint-regeneration-ty"></div><script src="https://defconskylude.github.io/joint-regeneration/ty.js"></script>
 *
 * Edit the copy in CONFIG, commit and push. GitHub Pages serves the new version within about 10 minutes.
 */
(function () {
  var CONFIG = {
    logoAlt: "Joint Regeneration Center of Utah",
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
    clinicTitle: "See What Makes Us Different",
    clinicKicker: "Inside the Clinic",
    clinicText: "Get a feel for our space, our team and how we work before you visit.",
    clinicVideo: { vimeo: "1213723622?h=e82a609329", poster: "v-clinic" },
    clinicPoints: [
      "Personal, unhurried consultations",
      "Nationally certified provider",
      "Non-surgical options under one roof"
    ],
    providerKicker: "Clinical Providers",
    providerTitle: "Meet Devon Duplain, PA-C",
    providerText: "Devon is the clinic’s leading full-time provider. He listens to your history, does the exam and answers your questions.",
    providerPoints: [
      "10+ years in nonsurgical joint care",
      "Nationally certified by the NCCPA",
      "Often spends 40 to 45 minutes on a first consultation"
    ],
    providerNote: "Outside the clinic, he loves camping with his wife and son.",
    providerVideo: { mp4: "video/devon.mp4", poster: "v-devon" },
    videosKicker: "Patient Stories",
    videosTitle: "Hear From Our Patients",
    videos: [
      { vimeo: "1069071681", poster: "v-carlos", name: "Carlos", about: "Knee pain" },
      { vimeo: "1069072200", poster: "v-howard", name: "Howard", about: "Knee pain" },
      { vimeo: "1062987712", poster: "v-amy", name: "Amy", about: "Thumb pain" }
    ],
    videosNote: "Individual results may vary.",
    reviewsKicker: "Verified Patient Reviews",
    reviewsTitle: "4.9 Stars From 106 Google Reviews",
    reviews: [
      ["Phyllis 4c", "I went to a consultation today with Devon Duplain and felt very confident of my upcoming treatment when I left his office. He & his staff are very friendly & did not hurry my visit. All of my questions were well answered. I highly recommend the office of Devon Duplain for any regeneration care you might need. I will be returning soon."],
      ["Randy Harrison", "The joint regeneration center of Utah has facilitated an incredible experience for the patient. Caring positive environment starting off with Haley at the reception desk, she is remarkable in every aspect, greetings, phones, documentation and well informed. Devon has such an awesome mannerism, very caring, extremely intelligent and dedicated to doing the injections consistently correctly. I am so happy that I found the Joint regeneration center of Utah. I can now go for walks, hike and bike again, yard work, doing my hobbies. I highly recommend them for knee care."],
      ["Tawnya Hansen", "Adam was very friendly and had great rapport with both my husband and myself. He really took the time to educate us on all the different options. I feel very confident having this clinic help me address my knee concerns. I have picked a course of treatment that I believe will be beneficial for a longer term than just getting cortisone shots. I feel the staff has excellent people skills and everyone made the experience very positive."],
      ["Leah Hensley", "Devon was an extremely friendly Dr. with excellent bedside manner. We discussed all my options for treatments. I never felt rushed and left feeling reassured in my choices. Im really glad we checked this place out! I hope others can find relief as well!"],
      ["Janet Crawford", "My Hylauronic knee injections have helped my knees avoid surgery and pain for years. Just when the pain is getting noticable it is time for my next series of injections. After the series my knees are fine again and I can pretty much enjoy any activity that I want."],
      ["kagan mateo", "This was the first time I tried laser. The treatment was painless and of short duration. The warming sensation felt really good on my injured wrist and I anticipate the increased mobility will last for several hours. The facility is very clean and staff are very courteous and professional."]
    ],
    reviewsLink: ["Read all reviews on Google", "https://www.google.com/maps/place/Joint+Regeneration+Center+of+Utah/@40.629785,-111.8540611,17z/data=!4m6!3m5!1s0x2f04b941fd7cdee3:0x55c923a3d11c6857"],
    photosKicker: "Our Clinic",
    photosTitle: "Know Where You’re Going",
    photosText: "Look for the brick building marked 6699. We’re in Suite 150.",
    photos: [
      { img: "clinic-building", w: 680, h: 907, alt: "Front entrance of the brick building at 6699 S 1300 E" },
      { img: "clinic-reception", w: 1000, h: 750, alt: "Reception desk" },
      { img: "clinic-waiting-1", w: 640, h: 480, alt: "Waiting room with leather chairs" },
      { img: "clinic-waiting-2", w: 640, h: 480, alt: "Waiting room by the window" },
      { img: "clinic-treatment", w: 680, h: 907, alt: "Treatment room with chair and ultrasound machine" }
    ],
    mapKicker: "Visit the Clinic",
    mapTitle: "6699 S 1300 E, Suite 150, Murray, UT 84121",
    mapText: "First floor, on the right. Parking is right outside.",
    mapQuery: "Joint Regeneration Center of Utah, 6699 S 1300 E Suite 150, Murray, UT 84121",
    mapLink: "Get directions"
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
    "#jr-ty .jr-logo{display:block;width:290px;max-width:100%;height:auto;padding:11px 16px;background:#fff;border-radius:10px;margin:0 0 20px}",
    "@media(max-width:860px){#jr-ty .jr-logo{margin-left:auto;margin-right:auto}}",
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
    "#jr-ty .jr-sec{padding-top:44px;padding-bottom:44px}",
    "#jr-ty .jr-alt{background:rgba(255,255,255,.045)}",
    "#jr-ty .jr-eye{font-size:16px;font-weight:700;color:#e0a3ff}",
    "#jr-ty .jr-sec h2{font-size:34px;font-weight:800;letter-spacing:-.02em;line-height:1.15;color:#fff;margin-top:6px;text-wrap:balance}",
    "#jr-ty .jr-mid h2,#jr-ty .jr-mid .jr-eye,#jr-ty .jr-mid .jr-lead{text-align:center}",
    "#jr-ty .jr-lead{margin-top:10px;font-size:18px;color:rgba(255,255,255,.92)}",
    "#jr-ty .jr-frame{position:relative;width:100%;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#1a0f33}",
    "#jr-ty .jr-frame iframe{position:absolute;top:0;left:0;width:100%;height:100%;border:0;display:block}",
    "#jr-ty .jr-clinic{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:48px;align-items:center}",
    "#jr-ty .jr-clinic ul{gap:12px;margin-top:20px}",
    "#jr-ty .jr-clinic li{display:flex;gap:12px;font-size:18px;font-weight:600;line-height:1.4;color:#fff}",
    "#jr-ty .jr-clinic li svg{flex:none;width:24px;height:24px;margin-top:1px}",
    "#jr-ty .jr-play{position:absolute;top:0;left:0;width:100%;height:100%;margin:0;padding:0;border:0;background:none;cursor:pointer;display:block}",
    "#jr-ty .jr-play img{width:100%;height:100%;object-fit:cover;display:block}",
    "#jr-ty .jr-play span{position:absolute;top:50%;left:50%;width:68px;height:68px;margin:-34px 0 0 -34px;border-radius:50%;background:#ff7a00;box-shadow:0 6px 24px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;transition:transform .15s}",
    "#jr-ty .jr-play:hover span{transform:scale(1.07)}",
    "#jr-ty .jr-play:focus-visible{outline:3px solid #e0a3ff;outline-offset:-3px}",
    "#jr-ty .jr-play svg{width:28px;height:28px;margin-left:4px}",
    "#jr-ty .jr-frame video{position:absolute;top:0;left:0;width:100%;height:100%;background:#000;display:block}",
    "#jr-ty .jr-bio{display:flex;gap:22px;align-items:center}",
    "#jr-ty .jr-bio img{flex:none;width:150px;height:150px;border-radius:16px;display:block}",
    "#jr-ty .jr-prov ul{gap:12px;margin-top:20px}",
    "#jr-ty .jr-prov li{display:flex;gap:12px;font-size:18px;font-weight:600;line-height:1.4;color:#fff}",
    "#jr-ty .jr-prov li svg{flex:none;width:24px;height:24px;margin-top:1px}",
    "#jr-ty .jr-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:48px;align-items:center}",
    "#jr-ty .jr-vids,#jr-ty .jr-revs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;margin-top:26px}",
    "#jr-ty .jr-vids p{margin-top:12px;font-size:16px;color:rgba(255,255,255,.92);text-align:center}",
    "#jr-ty .jr-vids b{font-weight:800;color:#fff}",
    "#jr-ty .jr-note{margin-top:20px;font-size:14px;color:rgba(255,255,255,.75);text-align:center}",
    "#jr-ty .jr-rev{background:#fff;border-radius:16px;padding:22px}",
    "#jr-ty .jr-rev .jr-gold{color:#b87400;letter-spacing:2px;font-size:17px;line-height:1}",
    "#jr-ty .jr-rev p{margin-top:10px;font-size:16px;line-height:1.5;color:#2f2f33}",
    "#jr-ty .jr-rev b{display:block;margin-top:14px;font-size:16px;font-weight:700;color:#2b1551}",
    "#jr-ty .jr-rev small{display:block;font-size:14px;color:#5f5f66}",
    "#jr-ty .jr-prov .jr-note{text-align:left;margin-top:18px;font-size:16px}",
    "#jr-ty .jr-link{margin-top:22px;font-size:17px;font-weight:700;text-align:center}",
    "#jr-ty .jr-link a{color:#fff;text-decoration:underline;text-underline-offset:4px;display:inline-block;padding:8px 4px}",
    "#jr-ty .jr-pics{display:grid;grid-template-columns:1.35fr 1fr 1fr 1.35fr;grid-template-rows:auto auto;gap:14px;margin-top:26px}",
    "#jr-ty .jr-pics div{position:relative;border-radius:14px;overflow:hidden;background:#1a0f33}",
    "#jr-ty .jr-pics img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block}",
    "#jr-ty .jr-pics div:nth-child(1){grid-column:1;grid-row:1/3}",
    "#jr-ty .jr-pics div:nth-child(2){grid-column:2/4;grid-row:1;aspect-ratio:16/9}",
    "#jr-ty .jr-pics div:nth-child(3){grid-column:2;grid-row:2;aspect-ratio:4/3}",
    "#jr-ty .jr-pics div:nth-child(4){grid-column:3;grid-row:2;aspect-ratio:4/3}",
    "#jr-ty .jr-pics div:nth-child(5){grid-column:4;grid-row:1/3}",
    "#jr-ty .jr-map{height:420px;aspect-ratio:auto;margin-top:26px}",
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
    "#jr-ty .jr-sec{padding-top:34px;padding-bottom:34px}#jr-ty .jr-sec h2{font-size:28px}#jr-ty .jr-lead{font-size:17px}#jr-ty .jr-clinic li{font-size:17px}",
    "#jr-ty .jr-clinic,#jr-ty .jr-two,#jr-ty .jr-vids,#jr-ty .jr-revs{grid-template-columns:minmax(0,1fr);gap:24px}#jr-ty .jr-revs{gap:14px}",
    "#jr-ty .jr-clinic h2,#jr-ty .jr-clinic .jr-eye,#jr-ty .jr-clinic .jr-lead{text-align:center}",
    "#jr-ty .jr-bio{flex-direction:column;gap:18px}#jr-ty .jr-bio h2,#jr-ty .jr-bio .jr-eye,#jr-ty .jr-prov .jr-lead{text-align:center}#jr-ty .jr-bio img{width:200px;height:200px}#jr-ty .jr-prov li{font-size:17px}",
    "#jr-ty .jr-pics{grid-template-columns:1fr 1fr;grid-template-rows:none;gap:10px}#jr-ty .jr-pics div:nth-child(n){grid-column:auto;grid-row:auto;aspect-ratio:4/3}",
    "#jr-ty .jr-pics div:nth-child(2){grid-column:1/3!important;order:-1}#jr-ty .jr-pics div:nth-child(1),#jr-ty .jr-pics div:nth-child(5){aspect-ratio:3/4!important}#jr-ty .jr-pics div:nth-child(3),#jr-ty .jr-pics div:nth-child(4){order:1}",
    "#jr-ty .jr-map{height:340px}",
    "#jr-ty h1{font-size:clamp(32px,10.4vw,60px)}",
    "#jr-ty .jr-logo{width:250px}#jr-ty .jr-sub{font-size:18px}#jr-ty .jr-prep li{font-size:17px}",
    "}"
  ].join("\n");
  var HTML = [
    "<main class=\"jr-in jr-main\">",
    "<section class=\"jr-copy\">",
    "<img class=\"jr-logo\" src=\"{{BASE}}img/logo-clear.webp\" width=\"759\" height=\"100\" alt=\"{{LOGOALT}}\">",
    "<h1>{{H1}} <span>{{H1B}}</span></h1>",
    "<p class=\"jr-sub\">{{SUB}}</p>",
    "<div class=\"jr-prep\"><h2>{{PREPTITLE}}</h2><ul>{{PREP}}</ul></div>",
    "<div class=\"jr-doc\">",
    "<img src=\"{{BASE}}img/devon.webp\" width=\"64\" height=\"64\" decoding=\"async\" alt=\"Devon Duplain, PA-C\">",
    "<div><b>Devon Duplain, PA-C</b><span class=\"jr-stars\" aria-hidden=\"true\">★★★★★</span> 4.9 from 106 Google reviews</div>",
    "</div>",
    "</section>",
    "<section class=\"jr-card\">",
    "<h2>{{NEXTTITLE}}</h2>",
    "<ol>{{STEPS}}</ol>",
    "<p class=\"jr-hours\">{{HOURS}}</p>",
    "</section>",
    "</main>",
    "<section class=\"jr-alt\"><div class=\"jr-in jr-sec jr-clinic\">",
    "<div class=\"jr-frame\">{{CLINICVIDEO}}</div>",
    "<div><p class=\"jr-eye\">{{CLINICKICKER}}</p><h2>{{CLINICTITLE}}</h2><p class=\"jr-lead\">{{CLINICTEXT}}</p><ul>{{CLINICPOINTS}}</ul></div>",
    "</div></section>",
    "<section class=\"jr-in jr-sec jr-two jr-prov\">",
    "<div><div class=\"jr-bio\"><img data-lazy=\"{{BASE}}img/devon-portrait.webp\" width=\"480\" height=\"480\" decoding=\"async\" alt=\"Devon Duplain, PA-C\">",
    "<div><p class=\"jr-eye\">{{PROVIDERKICKER}}</p><h2>{{PROVIDERTITLE}}</h2></div></div>",
    "<p class=\"jr-lead\">{{PROVIDERTEXT}}</p><ul>{{PROVIDERPOINTS}}</ul><p class=\"jr-note\">{{PROVIDERNOTE}}</p></div>",
    "<div class=\"jr-frame\">{{PROVIDERVIDEO}}</div>",
    "</section>",
    "<section class=\"jr-alt\"><div class=\"jr-in jr-sec jr-mid\">",
    "<p class=\"jr-eye\">{{VIDEOSKICKER}}</p><h2>{{VIDEOSTITLE}}</h2>",
    "<div class=\"jr-vids\">{{VIDEOS}}</div>",
    "<p class=\"jr-note\">{{VIDEOSNOTE}}</p>",
    "</div></section>",
    "<section class=\"jr-in jr-sec jr-mid\">",
    "<p class=\"jr-eye\">{{REVIEWSKICKER}}</p><h2>{{REVIEWSTITLE}}</h2>",
    "<div class=\"jr-revs\">{{REVIEWS}}</div>",
    "<p class=\"jr-link\">{{REVIEWSLINK}}</p>",
    "</section>",
    "<section class=\"jr-alt\"><div class=\"jr-in jr-sec jr-mid\">",
    "<p class=\"jr-eye\">{{PHOTOSKICKER}}</p><h2>{{PHOTOSTITLE}}</h2><p class=\"jr-lead\">{{PHOTOSTEXT}}</p>",
    "<div class=\"jr-pics\">{{PHOTOS}}</div>",
    "</div></section>",
    "<section class=\"jr-in jr-sec jr-mid\">",
    "<p class=\"jr-eye\">{{MAPKICKER}}</p><h2>{{MAPTITLE}}</h2><p class=\"jr-lead\">{{MAPTEXT}}</p>",
    "<div class=\"jr-frame jr-map\">{{MAP}}</div>",
    "<p class=\"jr-link\">{{MAPLINK}}</p>",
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

  function checks(list) {
    return list.map(function (b) { return "<li>" + CHECK + "<span>" + esc(b) + "</span></li>"; }).join("");
  }

  function link(text, url) {
    return "<a href=\"" + esc(url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(text) + "</a>";
  }

  // Shows a small preview image. The real player only loads when someone presses play.
  function player(v, title) {
    return "<button type=\"button\" class=\"jr-play\" data-src=\"" + esc(v.mp4 || v.vimeo) + "\" data-kind=\"" + (v.mp4 ? "mp4" : "vimeo") + "\" data-title=\"" + esc(title) + "\" aria-label=\"Play video: " + esc(title) + "\">" +
      "<img data-lazy=\"" + BASE + "img/" + v.poster + ".webp\" width=\"960\" height=\"540\" decoding=\"async\" alt=\"\">" +
      "<span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 3.5v17l14-8.5z\" fill=\"#fff\"/></svg></span></button>";
  }

  function play(btn) {
    var src = btn.getAttribute("data-src"), title = btn.getAttribute("data-title"), el;
    if (btn.getAttribute("data-kind") === "mp4") {
      el = document.createElement("video");
      el.controls = true;
      el.playsInline = true;
      el.poster = btn.querySelector("img").currentSrc;
      el.src = BASE + src;
    } else {
      el = document.createElement("iframe");
      el.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
      el.allowFullscreen = true;
      el.referrerPolicy = "strict-origin-when-cross-origin";
      el.src = "https://player.vimeo.com/video/" + src + (src.indexOf("?") < 0 ? "?" : "&") + "autoplay=1&dnt=1&title=0&byline=0&portrait=0";
    }
    el.title = title;
    btn.parentNode.replaceChild(el, btn);
    if (el.play) { var p = el.play(); if (p && p.catch) p.catch(function () {}); }
    el.focus();
  }

  // Images and the map load only when they are about to scroll into view. Browsers' own lazy loading starts too early.
  function lazyLoad(root) {
    var items = [].slice.call(root.querySelectorAll("[data-lazy]"));
    function load(el) {
      el.src = el.getAttribute("data-lazy");
      el.removeAttribute("data-lazy");
    }
    if (!("IntersectionObserver" in window)) { items.forEach(load); return; }
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { seen.unobserve(e.target); load(e.target); }
      });
    }, { rootMargin: "350px 0px" });
    items.forEach(function (el) { seen.observe(el); });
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
      BASE: BASE, LOGOALT: esc(CONFIG.logoAlt), H1: esc(CONFIG.h1[0]), H1B: esc(CONFIG.h1[1]), SUB: esc(CONFIG.sub),
      NEXTTITLE: esc(CONFIG.nextTitle), HOURS: esc(CONFIG.hours), PREPTITLE: esc(CONFIG.prepTitle),
      STEPS: CONFIG.steps.map(function (s, i) {
        return "<li><span class=\"jr-num\" aria-hidden=\"true\">" + (i + 1) + "</span><div><h3>" + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></div></li>";
      }).join(""),
      CLINICKICKER: esc(CONFIG.clinicKicker), CLINICTITLE: esc(CONFIG.clinicTitle), CLINICTEXT: esc(CONFIG.clinicText),
      CLINICVIDEO: player(CONFIG.clinicVideo, "Inside the clinic"), CLINICPOINTS: checks(CONFIG.clinicPoints),
      PROVIDERKICKER: esc(CONFIG.providerKicker), PROVIDERTITLE: esc(CONFIG.providerTitle), PROVIDERTEXT: esc(CONFIG.providerText),
      PROVIDERPOINTS: checks(CONFIG.providerPoints), PROVIDERNOTE: esc(CONFIG.providerNote), PROVIDERVIDEO: player(CONFIG.providerVideo, "Devon Duplain, PA-C"),
      VIDEOSKICKER: esc(CONFIG.videosKicker), VIDEOSTITLE: esc(CONFIG.videosTitle), VIDEOSNOTE: esc(CONFIG.videosNote),
      VIDEOS: CONFIG.videos.map(function (v) {
        return "<div><div class=\"jr-frame\">" + player(v, v.name + ", " + v.about) + "</div><p><b>" + esc(v.name) + "</b>, " + esc(v.about.toLowerCase()) + "</p></div>";
      }).join(""),
      REVIEWSKICKER: esc(CONFIG.reviewsKicker), REVIEWSTITLE: esc(CONFIG.reviewsTitle), REVIEWSLINK: link(CONFIG.reviewsLink[0], CONFIG.reviewsLink[1]),
      REVIEWS: CONFIG.reviews.map(function (v) {
        return "<div class=\"jr-rev\"><span class=\"jr-gold\" role=\"img\" aria-label=\"5 stars\">★★★★★</span><p>" + esc(v[1]) + "</p><b>" + esc(v[0]) + "</b><small>Google review</small></div>";
      }).join(""),
      PHOTOSKICKER: esc(CONFIG.photosKicker), PHOTOSTITLE: esc(CONFIG.photosTitle), PHOTOSTEXT: esc(CONFIG.photosText),
      PHOTOS: CONFIG.photos.map(function (p) {
        return "<div><img data-lazy=\"" + BASE + "img/" + p.img + ".webp\" width=\"" + p.w + "\" height=\"" + p.h + "\" decoding=\"async\" alt=\"" + esc(p.alt) + "\"></div>";
      }).join(""),
      MAPKICKER: esc(CONFIG.mapKicker), MAPTITLE: esc(CONFIG.mapTitle), MAPTEXT: esc(CONFIG.mapText),
      MAP: "<iframe data-lazy=\"https://www.google.com/maps?q=" + encodeURIComponent(CONFIG.mapQuery) + "&amp;z=15&amp;output=embed\" title=\"Map to the clinic\" referrerpolicy=\"no-referrer-when-downgrade\" allowfullscreen></iframe>",
      MAPLINK: link(CONFIG.mapLink, "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(CONFIG.mapQuery)),
      PREP: checks(CONFIG.prep)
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
    root.addEventListener("click", function (e) {
      var btn = e.target.closest(".jr-play");
      if (btn) play(btn);
    });
    fullBleed(host);
    lazyLoad(root);

    // Tracking waits for the page to finish loading, 3 seconds at most, so it never slows the page.
    var tracking = false;
    function track() {
      if (tracking) return;
      tracking = true;
      var t = document.createElement("script");
      t.src = BASE + "track.js";
      document.body.appendChild(t);
    }
    if (document.readyState === "complete") track();
    else { window.addEventListener("load", track); setTimeout(track, 3000); }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
