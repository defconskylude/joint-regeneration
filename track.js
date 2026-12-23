/*!
 * Visitor tracking for the three Joint Regeneration pages, sent to PostHog.
 * Turn it on by pasting the PostHog project token into TOKEN below. With no token, nothing loads.
 *
 * Privacy: no cookies, no visitor profiles, no session recordings, and no survey answers.
 * Your own visits: open any page once with ?notrack=1 to stop counting that browser, ?notrack=0 to count it again.
 */
(function () {
  var TOKEN = "";
  var API = "https://us.i.posthog.com";

  // Name shown in reports, and the sections to follow, top to bottom.
  var PAGES = {
    "jr-li": ["Listicle", {
      ".ba": "Top of page", '[data-q="1"]': "Question 1", '[data-q="2"]': "Question 2", '[data-q="3"]': "Question 3",
      '[data-q="4"]': "Question 4", '[data-q="5"]': "Question 5", '[data-q="6"]': "Question 6", '[data-q="7"]': "Question 7",
      ".stories": "Patient videos", ".ask h2": "Free consultation", ".card": "Survey"
    }],
    "jr-lp": ["Landing page", { h1: "Top of page", "iframe[title=survey]": "Survey" }],
    "jr-ty": ["Thank you page", {}]
  };

  var test = window.JR_TRACK_TEST;
  if (test) { TOKEN = test.token; API = test.api; }

  var off = new URLSearchParams(location.search).get("notrack"), skip = false;
  try {
    if (off === "1") localStorage.setItem("jr-notrack", "1");
    if (off === "0") localStorage.removeItem("jr-notrack");
    skip = localStorage.getItem("jr-notrack") === "1";
  } catch (e) {}

  // Skip the GHL editor (pages open in a frame there), previews and our own visits.
  var preview = !test && (window.top !== window || /(^localhost$|^127\.|\.github\.io$)/.test(location.hostname));
  if (!TOKEN || skip || off === "1" || preview || window.JR_TRACKING) return;

  var id = Object.keys(PAGES).filter(function (k) { return document.getElementById(k); })[0];
  if (!id) return;
  window.JR_TRACKING = true;
  var root = document.getElementById(id), page = PAGES[id][0];

  // PostHog's standard loader: queues calls until the library arrives.
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],o="init capture register".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  posthog.init(TOKEN, {
    api_host: API,
    defaults: "2026-08-30",
    cookieless_mode: "always",
    person_profiles: "never",
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_feature_flags: true,
    capture_heatmaps: true,
    capture_dead_clicks: true,
    capture_pageview: false,
    capture_pageleave: true,
    mask_all_text: true,
    mask_all_element_attributes: true,
    mask_personal_data_properties: true,
    custom_personal_data_properties: ["joint"],
    // One heatmap per page, whatever ad link people came from.
    before_send: function (e) {
      var h = e && e.properties && e.properties.$heatmap_data;
      if (h) {
        var url = location.origin + location.pathname, all = [];
        Object.keys(h).forEach(function (k) { all = all.concat(h[k]); });
        e.properties.$heatmap_data = {};
        e.properties.$heatmap_data[url] = all;
      }
      return e;
    }
  });

  var h1 = root.querySelector("h1");
  posthog.register({ page: page, headline: h1 ? h1.textContent.trim().replace(/\s+/g, " ") : "" });

  function send(name, props, leaving) {
    posthog.capture(name, props || {}, leaving ? { transport: "sendBeacon" } : undefined);
  }
  var sent = {};
  function once(key, name, props) {
    if (sent[key]) return;
    sent[key] = 1;
    send(name, props);
  }

  send("$pageview");
  if (id === "jr-ty") send("lead_thank_you_page");

  // Clicks that matter
  root.addEventListener("click", function (e) {
    var t = e.target.closest(".jr-play");
    if (t) return send("video_played", { video: t.getAttribute("data-title") });
    if (e.target.closest(".taps button")) return once("taps", "tap_list_used");
    t = e.target.closest("a");
    if (t) send("button_clicked", { button: t.textContent.trim().replace(/\s+/g, " ").slice(0, 80) });
  }, true);

  // The survey is GHL's own frame. We can see that someone clicked into it, never what they answered.
  window.addEventListener("blur", function () {
    setTimeout(function () {
      var a = document.activeElement;
      if (a && a.tagName === "IFRAME" && /\/widget\/survey\//.test(a.src)) once("survey", "survey_started");
    }, 0);
  });

  // Section reached, seconds spent there, scroll depth, and where people leave
  var parts = Object.keys(PAGES[id][1]).map(function (sel) { return { sel: sel, name: PAGES[id][1][sel], ms: 0 }; });
  var at = null, last = Date.now(), deepest = 0;

  function look() {
    var mid = window.innerHeight * 0.6, now = null;
    parts.forEach(function (p) {
      var el = root.querySelector(p.sel);
      if (el && el.getBoundingClientRect().top < mid) now = p;
    });
    if (now) once("s:" + now.name, "section_reached", { section: now.name });
    at = now;
    var full = document.documentElement.scrollHeight;
    var pct = Math.min(100, Math.round((window.pageYOffset + window.innerHeight) / full * 100));
    if (pct > deepest) deepest = pct;
    [25, 50, 75, 90].forEach(function (n) { if (deepest >= n) once("d" + n, "scroll_depth", { percent: n }); });
  }
  setInterval(function () {
    var t = Date.now(), gap = t - last;
    last = t;
    if (document.hidden) return;
    look();
    if (at && gap < 3000) at.ms += gap;
  }, 1000);

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) { last = Date.now(); return; }
    parts.forEach(function (p) {
      var s = Math.round(p.ms / 1000);
      if (s) send("section_time", { section: p.name, seconds: s }, true);
      p.ms = 0;
    });
    send("page_hidden", { last_section: at ? at.name : "Top of page", deepest_percent: deepest }, true);
  });
})();
