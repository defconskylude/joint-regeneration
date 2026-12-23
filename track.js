/*!
 * Page Insights tracker for the three Joint Regeneration pages. Our own system, no outside analytics company.
 * Turn it on by putting the address of our collector in API below. With no address, nothing is sent.
 *
 * Privacy: no cookies, no IP kept, no session recordings, no survey answers, no ad click IDs.
 * Your own visits: open any page once with ?notrack=1 to stop counting that browser, ?notrack=0 to count it again.
 */
(function () {
  var API = "";
  var SITE = "joint-regeneration";

  // Name shown in reports, and the sections to follow, top to bottom. "h2" alone means every heading is a section.
  var PAGES = {
    "jr-li": ["Listicle", {
      ".ba": "Top of page", '[data-q="1"]': "Question 1", '[data-q="2"]': "Question 2", '[data-q="3"]': "Question 3",
      '[data-q="4"]': "Question 4", '[data-q="5"]': "Question 5", '[data-q="6"]': "Question 6", '[data-q="7"]': "Question 7",
      ".stories": "Patient videos", ".ask h2": "Free consultation", ".card": "Survey"
    }],
    "jr-lp": ["Landing page", { h1: "Top of page", "iframe[title=survey]": "Survey" }],
    "jr-ty": ["Thank you page", "h2"]
  };

  var qs = new URLSearchParams(location.search), local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var test = local && window.TRACK_TEST;
  if (test) API = test;

  var id = Object.keys(PAGES).filter(function (k) { return document.getElementById(k); })[0];
  if (!id || window.PAGE_INSIGHTS) return;
  var root = document.getElementById(id), conf = PAGES[id];
  function trim(s) { return String(s || "").replace(/\s+/g, " ").trim(); }

  var parts = conf[1] === "h2"
    ? [].map.call(root.querySelectorAll("h1,h2"), function (el, i) { return { el: el, name: i ? trim(el.textContent).slice(0, 60) : "Top of page", ms: 0 }; })
    : Object.keys(conf[1]).map(function (s) { return { el: root.querySelector(s), name: conf[1][s], ms: 0 }; });
  parts = parts.filter(function (p) { return p.el; });

  // ---- Heatmap view: our dashboard opens the page in a frame and sends the points to draw ----
  if (window.top !== window && qs.get("heatmap") === "1") {
    window.PAGE_INSIGHTS = "heatmap";
    return heatmap();
  }

  var off = qs.get("notrack"), skip = off === "1";
  try {
    if (off === "1") localStorage.setItem("jr-notrack", "1");
    if (off === "0") localStorage.removeItem("jr-notrack");
    skip = localStorage.getItem("jr-notrack") === "1";
  } catch (e) {}

  // Skip the GHL editor (pages open in a frame there), previews, robots and our own visits.
  if (!API || skip || navigator.webdriver && !test || !test && (window.top !== window || local || /\.github\.io$/.test(location.hostname))) return;
  window.PAGE_INSIGHTS = "on";

  // ---- About this visit ----
  var ua = navigator.userAgent, ref = "";
  try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch (e) {}
  if (ref === location.hostname.replace(/^www\./, "")) ref = "";
  var h1 = root.querySelector("h1");
  var v = {
    id: [].map.call(crypto.getRandomValues(new Uint8Array(16)), function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""),
    site: SITE, page: conf[0], host: location.hostname, path: location.pathname, headline: h1 ? trim(h1.textContent).slice(0, 160) : "",
    source: qs.get("utm_source") || (qs.has("fbclid") ? "facebook" : qs.has("gclid") ? "google" : qs.has("ttclid") ? "tiktok" : ""),
    medium: qs.get("utm_medium") || "", campaign: qs.get("utm_campaign") || "", content: qs.get("utm_content") || "", term: qs.get("utm_term") || "",
    ref: ref,
    device: /iPad|Tablet|Android(?!.*Mobile)/i.test(ua) || /Macintosh/.test(ua) && navigator.maxTouchPoints > 1 ? "Tablet" : /Mobi|iPhone/i.test(ua) ? "Phone" : "Computer",
    browser: /FBAN|FBAV/.test(ua) ? "Facebook app" : /Instagram/.test(ua) ? "Instagram app" : /Edg\//.test(ua) ? "Edge" : /SamsungBrowser/.test(ua) ? "Samsung" :
      /Firefox|FxiOS/.test(ua) ? "Firefox" : /Chrome|CriOS/.test(ua) ? "Chrome" : /Safari/.test(ua) ? "Safari" : "Other",
    os: /iPhone|iPad/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Mac/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : "Other",
    secs: 0, depth: 0, load: 0, lcp: 0, firstScroll: 0, errors: 0, last: "", parts: [], acts: [], clicks: [], moves: []
  };
  try {
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { v.lcp = Math.round(e.startTime); }); }).observe({ type: "largest-contentful-paint", buffered: true });
  } catch (e) {}
  window.addEventListener("error", function () { v.errors++; });

  var active = 0, at = null, last = Date.now();
  function secs() { return Math.round(active / 1000); }
  function act(kind, label) { if (v.acts.length < 25) v.acts.push([kind, trim(label).slice(0, 80), secs()]); }
  function once(kind, label) { if (!v.acts.some(function (a) { return a[0] === kind; })) act(kind, label); }

  // ---- Sending: the whole visit so far each time, so a lost message costs nothing ----
  function send() {
    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    v.secs = secs();
    v.load = nav ? Math.round(nav.loadEventEnd) : 0;
    v.last = at ? at.name : "Top of page";
    v.parts = parts.filter(function (p) { return p.seen; }).map(function (p) { return [p.name, Math.round(p.ms / 1000)]; });
    v.moves = Object.keys(moves).map(function (k) { return k.split("|").map(function (x, i) { return i ? Number(x) : x; }).concat(moves[k]); });
    var body = JSON.stringify(v);
    if (!(navigator.sendBeacon && navigator.sendBeacon(API + "/c", body))) fetch(API + "/c", { method: "POST", body: body, mode: "no-cors", keepalive: true }).catch(function () {});
  }

  // ---- Time and scrolling ----
  function look() {
    var mid = window.innerHeight * 0.6, now = null;
    parts.forEach(function (p) { if (p.el.getBoundingClientRect().top < mid) now = p; });
    // Someone who jumps to the survey still passed the sections in between
    if (now) parts.some(function (p) { p.seen = true; return p === now; });
    at = now;
    v.depth = Math.max(v.depth, Math.min(100, Math.round((window.pageYOffset + window.innerHeight) / document.documentElement.scrollHeight * 100)));
    if (!v.firstScroll && window.pageYOffset > 100) v.firstScroll = Math.max(1, secs());
  }
  var ticks = 0, sendAt = { 2: 1, 10: 1, 30: 1 };
  setInterval(function () {
    var t = Date.now(), gap = t - last;
    last = t;
    if (document.hidden || active > 1800000) return;
    look();
    if (gap < 3000) { active += gap; if (at) at.ms += gap; }
    ticks++;
    if (sendAt[ticks] || ticks % 60 === 0) send();
  }, 1000);
  document.addEventListener("visibilitychange", function () { last = Date.now(); if (document.hidden) send(); });
  window.addEventListener("pagehide", send);

  // ---- Clicks and mouse ----
  // A point is saved as "which element, and how far across and down it", so it lands right on any screen size.
  function spot(e) {
    var el = e.target.closest("[data-private]"), hide = !!el;
    el = el || e.target;
    if (!root.contains(el)) return null;
    var r = el.getBoundingClientRect(), way = [];
    for (var n = el; n !== root; n = n.parentNode) way.unshift([].indexOf.call(n.parentNode.children, n));
    if (!r.width || !r.height) return null;
    // In a private area we note that it was used, never which answer
    return [way.join("."), hide ? 0.5 : +((e.clientX - r.left) / r.width).toFixed(2), hide ? 0.5 : +((e.clientY - r.top) / r.height).toFixed(2)];
  }
  function label(el) {
    var img = el.closest("img,picture"), pic = img && (img.tagName === "IMG" ? img : img.querySelector("img"));
    return pic ? "Photo: " + (pic.alt || "no description") : trim(el.textContent).slice(0, 80) || el.tagName.toLowerCase();
  }

  var burst = [], changed = 0;
  new MutationObserver(function () { changed = Date.now(); }).observe(root, { childList: true, subtree: true, attributes: true });
  window.addEventListener("scroll", function () { changed = Date.now(); }, { passive: true });

  root.addEventListener("click", function (e) {
    var p = spot(e), t = e.target, now = Date.now();
    if (p && v.clicks.length < 60) v.clicks.push(p);
    if (t.closest("[data-private]")) return once("tap", "Used the tap list");
    burst = burst.filter(function (b) { return now - b.t < 1000 && Math.abs(b.x - e.clientX) < 30 && Math.abs(b.y - e.clientY) < 30; });
    burst.push({ t: now, x: e.clientX, y: e.clientY });
    if (burst.length === 3) act("rage", label(t));
    var play = t.closest(".jr-play");
    if (play) return act("video", play.getAttribute("data-title") || "Video");
    var btn = t.closest("a,button,summary,[role=button]");
    if (btn) return act("click", label(btn));
    if (t.closest("input,label,select,textarea,video,iframe")) return;
    // Nothing on the page moved or changed after the click: people expected something to happen there
    setTimeout(function () { if (changed < now && !String(getSelection())) act("dead", label(t)); }, 1200);
  }, true);

  // Mouse: where it rests, twice a second at most
  var moves = {}, spots = 0, next = 0;
  root.addEventListener("mousemove", function (e) {
    var now = Date.now();
    if (now < next || v.device !== "Computer") return;
    next = now + 500;
    var p = spot(e);
    if (!p) return;
    var k = p.join("|");
    if (moves[k]) moves[k]++; else if (spots < 90) { moves[k] = 1; spots++; }
  }, { passive: true });

  // The survey is GHL's own frame. We can see that someone clicked into it, never what they answered.
  window.addEventListener("blur", function () {
    setTimeout(function () {
      var a = document.activeElement;
      if (a && a.tagName === "IFRAME" && /\/widget\/survey\//.test(a.src)) { once("survey", "Started the survey"); send(); }
    }, 0);
  });
  look();

  // ---- Drawing the heatmap (dashboard only) ----
  function heatmap() {
    var data = null, box = document.createElement("div");
    box.style.cssText = "position:absolute;left:0;top:0;width:100%;pointer-events:none;z-index:2147483647";
    document.body.appendChild(box);
    function find(way) {
      var n = root;
      (way ? way.split(".") : []).forEach(function (i) { n = n && n.children[i]; });
      for (var p = n; p && p !== document.body; p = p.parentNode) if (getComputedStyle(p).position === "fixed") return null;
      return n;
    }
    function draw() {
      if (!data) return;
      var W = document.documentElement.clientWidth, H = root.getBoundingClientRect().bottom + window.pageYOffset;
      box.textContent = "";
      if (data.mode === "scroll") {
        parts.forEach(function (p) {
          var pct = data.reach[p.name], line = document.createElement("div"), tag = document.createElement("b");
          if (pct === undefined) return;
          line.style.cssText = "position:absolute;left:0;width:100%;border-top:3px solid #1757ac;top:" + Math.max(0, p.el.getBoundingClientRect().top + window.pageYOffset - 6) + "px";
          tag.style.cssText = "position:absolute;right:0;top:0;background:#1757ac;color:#fff;font:700 15px/1 system-ui,sans-serif;padding:8px 10px;border-radius:0 0 0 8px";
          tag.textContent = pct + "% got here";
          line.appendChild(tag);
          box.appendChild(line);
        });
        return;
      }
      // Half size keeps very long pages inside the browser's canvas limit
      var c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true }), s = 0.5, R = 26 * s;
      c.width = Math.max(1, W * s); c.height = Math.max(1, Math.min(16000, H * s));
      c.style.cssText = "width:" + c.width / s + "px;height:" + c.height / s + "px;display:block";
      var pts = data.points.map(function (p) {
        var el = find(p[0]), r = el && el.getBoundingClientRect();
        return r && r.width ? [(r.left + p[1] * r.width) * s, (r.top + window.pageYOffset + p[2] * r.height) * s, p[3] || 1] : null;
      }).filter(Boolean);
      // How hot the busiest 50px square is sets the scale
      var grid = {}, top = 1;
      pts.forEach(function (p) { var k = Math.round(p[0] / 25) + "," + Math.round(p[1] / 25); grid[k] = (grid[k] || 0) + p[2]; top = Math.max(top, grid[k]); });
      pts.forEach(function (p) {
        var f = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], R);
        f.addColorStop(0, "rgba(0,0,0," + Math.max(0.12, Math.min(1, p[2] / top)) + ")");
        f.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = f;
        g.fillRect(p[0] - R, p[1] - R, R * 2, R * 2);
      });
      for (var y = 0; y < c.height; y += 1000) {
        var im = g.getImageData(0, y, c.width, Math.min(1000, c.height - y)), a = im.data;
        for (var i = 0; i < a.length; i += 4) if (a[i + 3]) {
          var q = a[i + 3] / 255;
          a[i] = 250 - 60 * q; a[i + 1] = 130 * (1 - q); a[i + 2] = 60 * (1 - q); a[i + 3] = 255 * Math.min(0.85, 0.25 + q * 0.75) * Math.min(1, q * 8);
        }
        g.putImageData(im, 0, y);
      }
      box.appendChild(c);
    }
    window.addEventListener("message", function (e) {
      if (e.source !== window.parent || !(API && e.origin === API || local) || !e.data || e.data.type !== "page-insights") return;
      data = e.data;
      draw();
    });
    // Photos load as you scroll and push things down, so redraw when the page changes height
    if (window.ResizeObserver) new ResizeObserver(draw).observe(root);
    window.addEventListener("resize", draw);
    window.parent.postMessage({ type: "page-insights-ready" }, "*");
  }
})();
