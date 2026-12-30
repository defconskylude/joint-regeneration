/*!
 * Joint Regeneration Center of Utah listicle, loaded by one line in GHL:
 *   <div id="joint-regeneration-listicle"></div><script src="https://defconskylude.github.io/joint-regeneration/listicle.js"></script>
 *
 * Match the headline to the ad with ?headline=Your+headline+here  No headline shows defaultHeadline.
 * Put *stars* around words to underline them in red.
 */
(function () {
  var CONFIG = {
    surveyUrl: "https://api.leadconnectorhq.com/widget/survey/BbIMmRCN9DJoaI9AHElT",
    defaultHeadline: "7 Questions to Ask If Your Hip or Shoulder *Wakes You Up at Night*",
    // Photos for questions, by number. Each needs two files in img/: name.webp (1200 wide) and name-m.webp (760 wide, for phones).
    photos: {
      2: { img: "li-q2", alt: "Older man lying awake at night, holding his sore shoulder" },
      4: { img: "li-q4", alt: "Older woman holding her sore shoulder as she reaches for a mug" },
      6: { img: "li-q6", alt: "Older woman relaxing in a treatment chair beside an ultrasound machine" }
    },
    videos: [
      { vimeo: "1069071681", poster: "v-carlos", name: "Carlos, knee pain.", text: "At 66, he wanted to act before it got worse." },
      { vimeo: "1062982436?h=9150d889e6", poster: "v-james", name: "James, back pain.", text: "Surgery was “definitely not something I wanted to do.”" },
      { vimeo: "1062987712", poster: "v-amy", name: "Amy, thumb pain.", text: "She’s a nurse who didn’t want steroids or surgery." }
    ],
    checks: [
      "Your story: what hurts, what you’ve tried and what’s frustrated you",
      "Your hopes: what you want to get back to doing",
      "Your options, and whether regenerative therapy makes sense for you",
      "What outcome is realistic, your next steps and care afterward"
    ],
    tally: ["", "That’s one trade.", "That’s two trades.", "That’s all three."]
  };

  var BASE = "https://defconskylude.github.io/joint-regeneration/";
  var me = document.currentScript;
  if (me && /listicle\.js/.test(me.src)) BASE = me.src.replace(/listicle\.js.*$/, "");

  var CHECK = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#ff7a00\"/><path d=\"M6.8 12.4l3.5 3.5 7-7.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
  var CSS = [
    "#jr-li,#jr-li *{box-sizing:border-box}",
    "#jr-li{font-family:Inter,-apple-system,\"Segoe UI\",sans-serif;font-size:19px;line-height:1.65;color:#2b2536;background:#fff;-webkit-text-size-adjust:100%}",
    "#jr-li h1,#jr-li h2,#jr-li h3,#jr-li p,#jr-li ul,#jr-li ol,#jr-li li{margin:0;padding:0;font-family:inherit;text-transform:none;text-align:left}",
    "#jr-li ul,#jr-li ol{list-style:none}",
    "#jr-li p{color:inherit;font-size:inherit;line-height:inherit}",
    "#jr-li b{font-weight:700}",
    "#jr-li .w{width:100%;max-width:700px;margin:0 auto;padding:0 20px}",
    "#jr-li .label{font-size:14px;color:#5f5870;padding-top:18px}",
    "#jr-li h1{font-size:clamp(35px,6.2vw,56px);font-weight:900;line-height:1.17;letter-spacing:-.035em;color:#23104a;margin-top:14px;text-wrap:balance}",
    "#jr-li h1 u{text-decoration:underline;text-decoration-color:#e0202b;text-decoration-thickness:.085em;text-underline-offset:.12em;text-decoration-skip-ink:none}",
    "#jr-li .ba{margin:26px 0 0;padding:0}",
    "#jr-li .ba>div{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
    "#jr-li .ba>div>div{border-radius:14px;overflow:hidden;background:#23104a}",
    "#jr-li .ba img{display:block;width:100%;height:auto;aspect-ratio:7/8;object-fit:cover}",
    "#jr-li .ba b{display:block;color:#fff;text-align:center;font-size:clamp(15px,2.6vw,19px);line-height:1.3;padding:11px 6px}",
    "#jr-li .ba figcaption{font-size:14px;line-height:1.4;color:#5f5870;margin-top:8px}",
    "#jr-li .dek{font-size:21px;line-height:1.5;color:#4b4359;margin-top:18px}",
    "#jr-li .intro{margin-top:26px;padding-bottom:14px}",
    "#jr-li .flow>*+*{margin-top:18px}",
    "#jr-li .q{padding:44px 0 8px;scroll-margin-top:40px}",
    "#jr-li .q .n{display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;background:#5a3f88;color:#fff;font-size:21px;font-weight:800;line-height:1}",
    "#jr-li .q h2{font-size:clamp(27px,4.4vw,36px);font-weight:800;line-height:1.18;letter-spacing:-.025em;color:#23104a;margin-top:14px;text-wrap:balance}",
    "#jr-li .try{background:#fff5eb;border-radius:14px;padding:18px 20px}",
    "#jr-li .pace{background:#f4effb;border-radius:14px;padding:22px;font-size:20px;line-height:1.55;color:#3a2466;font-weight:500}",
    "#jr-li .pace p+p{margin-top:12px}",
    "#jr-li .warn{border:1.5px solid #d9cfe9;border-radius:14px;padding:18px 20px;font-size:18px}",
    "#jr-li .taps{display:grid;gap:10px}",
    "#jr-li .taps button{display:flex;align-items:center;gap:14px;width:100%;min-height:58px;text-align:left;font:inherit;font-size:18px;font-weight:600;line-height:1.35;color:#2b2536;background:#fff;border:1.5px solid #cfc3e3;border-radius:14px;padding:13px 16px;margin:0;cursor:pointer;-webkit-appearance:none;appearance:none}",
    "#jr-li .taps button i{flex:none;width:26px;height:26px;border-radius:50%;border:2px solid #a899c4;display:flex;align-items:center;justify-content:center}",
    "#jr-li .taps button i svg{width:14px;height:14px;opacity:0}",
    "#jr-li .taps button[aria-pressed=true]{border-color:#ff7a00;background:#fff8f1}",
    "#jr-li .taps button[aria-pressed=true] i{background:#ff7a00;border-color:#ff7a00}",
    "#jr-li .taps button[aria-pressed=true] i svg{opacity:1}",
    "#jr-li .hint{font-size:16px;color:#5f5870}",
    "#jr-li .tally{min-height:29px;font-weight:600;font-size:17px;color:#5a3f88}",
    "#jr-li .rows{border-top:1.5px solid #e4dcf0}",
    "#jr-li .rows li{padding:16px 0;border-bottom:1.5px solid #e4dcf0}",
    "#jr-li .rows b{color:#23104a}",
    "#jr-li .steps{display:grid;gap:16px}",
    "#jr-li .steps li{display:flex;gap:14px}",
    "#jr-li .steps span{flex:none;width:32px;height:32px;border-radius:50%;background:#efe7fa;color:#5a3f88;font-size:16px;font-weight:800;display:flex;align-items:center;justify-content:center}",
    "#jr-li .photo{border-radius:16px;overflow:hidden;background:#efe9f7;position:relative;aspect-ratio:16/10}",
    "#jr-li .photo img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block}",
    "#jr-li .stories{background:#f4effb;margin-top:56px;padding:52px 0 48px}",
    "#jr-li .wide{width:100%;max-width:1120px;margin:0 auto;padding:0 20px}",
    "#jr-li .stories h2,#jr-li .ask h2{font-size:clamp(28px,4.4vw,38px);font-weight:800;line-height:1.16;letter-spacing:-.025em;text-wrap:balance}",
    "#jr-li .stories h2{color:#23104a;text-align:center}",
    "#jr-li .stories .sub{text-align:center;margin-top:12px}",
    "#jr-li .vids{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:28px}",
    "#jr-li .vids p{font-size:17px;line-height:1.5;margin-top:12px}",
    "#jr-li .note{font-size:15px;color:#5f5870;text-align:center!important;margin-top:24px!important}",
    "#jr-li .jr-frame{position:relative;width:100%;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#1a0f33}",
    "#jr-li .jr-frame iframe,#jr-li .jr-frame video{position:absolute;top:0;left:0;width:100%;height:100%;border:0;display:block}",
    "#jr-li .jr-play{position:absolute;top:0;left:0;width:100%;height:100%;margin:0;padding:0;border:0;background:none;cursor:pointer;display:block}",
    "#jr-li .jr-play img{width:100%;height:100%;object-fit:cover;display:block}",
    "#jr-li .jr-play span{position:absolute;top:50%;left:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:#ff7a00;box-shadow:0 6px 24px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center}",
    "#jr-li .jr-play svg{width:26px;height:26px;margin-left:4px}",
    "#jr-li .ask{background:radial-gradient(900px 620px at 88% 45%,rgba(123,94,167,.6),transparent 70%),#0a0020;color:#fff;padding:56px 0 52px}",
    "#jr-li .ask .two{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:52px;align-items:start}",
    "#jr-li .ask h2{color:#fff}",
    "#jr-li .logo{display:block;width:290px;max-width:100%;height:auto;padding:11px 16px;background:#fff;border-radius:10px;margin-bottom:18px}",
    "#jr-li .top{display:block;width:290px;max-width:80%;height:auto;margin-top:20px}",
    "#jr-li .ask .place{font-size:18px;font-weight:700;line-height:1.35;color:#fff}",
    "#jr-li .ask .place+h2{margin-top:10px}",
    "#jr-li .checks{display:grid;gap:12px}",
    "#jr-li .checks li{display:flex;gap:12px;font-weight:600;font-size:18px;line-height:1.4}",
    "#jr-li .checks svg{flex:none;width:24px;height:24px;margin-top:1px}",
    "#jr-li .dev{display:flex;gap:16px;align-items:center}",
    "#jr-li .dev img{flex:none;width:84px;height:84px;border-radius:50%;display:block;background:#2a1a4d}",
    "#jr-li .dev b{display:block;font-size:18px;line-height:1.35}",
    "#jr-li .dev span{font-size:16px;line-height:1.4;color:rgba(255,255,255,.9)}",
    "#jr-li .dev em{font-style:normal;color:#f7d57e;letter-spacing:2px}",
    "#jr-li .card{background:#fff;color:#2b2536;border-radius:20px;padding:28px 24px;box-shadow:0 24px 60px rgba(0,0,0,.4);scroll-margin-top:20px}",
    "#jr-li .card h3{font-size:24px;font-weight:800;line-height:1.22;letter-spacing:-.02em;color:#2b1551;text-align:center;text-wrap:balance;position:relative;z-index:1}",
    "#jr-li .card>p{text-wrap:balance;font-size:16px;line-height:1.5;color:#48424f;text-align:center;margin-top:10px;position:relative;z-index:1}",
    "#jr-li .survey{margin:-20px -24px -46px;min-height:430px}",
    "#jr-li .survey iframe{width:100%;border:0;display:block}",
    "#jr-li .card>p.end{border-top:1px solid #e9e4f5;padding-top:14px;font-weight:600;color:#5a3f88}",
    "#jr-li .foot{background:#07001a;color:rgba(255,255,255,.75);padding:24px 0 90px}",
    "#jr-li .foot p{font-size:13px;line-height:1.5}",
    "#jr-li .foot p+p{margin-top:8px}",
    "#jr-li .foot a{color:inherit;text-decoration:underline}",
    "#jr-li .bar{position:fixed;top:0;left:0;right:0;z-index:50;background:#fff;box-shadow:0 1px 10px rgba(35,16,74,.13);transform:translateY(-110%);transition:transform .2s}",
    "#jr-li .bar.on{transform:none}",
    "#jr-li .bar p{font-size:14px;font-weight:600;color:#5a3f88;text-align:center;padding:7px 0 6px;line-height:1.3}",
    "#jr-li .bar div{height:3px;background:#5a3f88;width:0;transition:width .25s}",
    "#jr-li .go{position:fixed;left:0;right:0;bottom:0;z-index:50;padding:10px 16px calc(12px + env(safe-area-inset-bottom));background:#fff;box-shadow:0 -4px 20px rgba(35,16,74,.16);transform:translateY(120%);visibility:hidden;transition:transform .25s,visibility .25s}",
    "#jr-li .go.on{transform:none;visibility:visible}",
    "#jr-li .go a{display:block;max-width:640px;margin:0 auto;background:#c8480a;color:#fff;font-weight:800;font-size:17px;line-height:1.3;text-wrap:balance;text-align:center;text-decoration:none;border-radius:12px;padding:15px 18px}",
    "#jr-li a:focus-visible,#jr-li button:focus-visible{outline:3px solid #7b4fd0;outline-offset:3px}",
    "@media(max-width:860px){",
    "#jr-li{font-size:18px}",
    "#jr-li .dek{font-size:19px}",
    "#jr-li .q{padding-top:36px}",
    "#jr-li .pace{font-size:19px;padding:20px}",
    "#jr-li .vids,#jr-li .ask .two{grid-template-columns:minmax(0,1fr)}",
    "#jr-li .vids{gap:26px}",
    "#jr-li .ask .two{gap:32px}",
    "#jr-li .card{padding:24px 18px}",
    "#jr-li .survey{margin-left:-18px;margin-right:-18px}",
    "}",
    "@media(prefers-reduced-motion:reduce){#jr-li *{transition:none!important}}"
  ].join("\n");
  var HTML = [
    "<div class=\"bar\" aria-hidden=\"true\"><p></p><div></div></div>",
    "<main><div class=\"w\">",
    "<img class=\"top\" src=\"{{BASE}}img/logo-clear.webp\" width=\"759\" height=\"100\" decoding=\"async\" alt=\"Joint Regeneration Center of Utah\">",
    "<p class=\"label\">Advertisement &nbsp;|&nbsp; 5-minute read</p>",
    "<h1>{{H1}}</h1>",
    "<p class=\"dek\">Two or three of these you may already know. Number 4 is the one to read before your next shot.</p>",
    "<figure class=\"ba\"><div><div><img src=\"{{BASE}}img/li-before.webp\" width=\"560\" height=\"640\" decoding=\"async\" alt=\"Older woman bent forward, holding her sore hip\"><b>Living around it</b></div><div><img src=\"{{BASE}}img/li-after.webp\" width=\"560\" height=\"640\" decoding=\"async\" alt=\"The same woman smiling as she talks with a provider\"><b>Getting answers</b></div></div><figcaption>Images are for illustration and don’t show actual patients.</figcaption></figure>",
    "<div class=\"intro flow\"><p>If your hip or shoulder hurts, you’ve probably been handed a lot of answers. Rest it. Ice it. Take something. Wait and see.</p>",
    "<p>This page is different. It’s seven questions. They’ll help you work out what’s going on, what your treatment options are (surgical and not), and what to ask before you pick one.</p>",
    "<p>Start with last night.</p></div>",
    "<section class=\"q\" data-q=\"1\"><span class=\"n\" aria-hidden=\"true\">1</span><h2>Which side did you sleep on last night, and did you get to choose?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>Sounds like a silly question. It isn’t.</p><p>Most sore joints don’t announce themselves. They make small trades with you.</p><p class=\"hint\">Tap any that sound familiar.</p><div class=\"taps\" data-private><button type=\"button\" aria-pressed=\"false\"><i aria-hidden=\"true\"><svg viewBox=\"0 0 16 16\"><path d=\"M3 8.5l3.3 3.3L13 5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></i><span>You switch sides in bed.</span></button><button type=\"button\" aria-pressed=\"false\"><i aria-hidden=\"true\"><svg viewBox=\"0 0 16 16\"><path d=\"M3 8.5l3.3 3.3L13 5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></i><span>You reach for the top shelf with the other arm.</span></button><button type=\"button\" aria-pressed=\"false\"><i aria-hidden=\"true\"><svg viewBox=\"0 0 16 16\"><path d=\"M3 8.5l3.3 3.3L13 5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></i><span>You take the stairs one at a time and tell yourself you’re tired.</span></button></div><p class=\"tally\" aria-live=\"polite\"></p><p>Each trade is so small you hardly notice. Add them up and you’re living around a joint.</p><p class=\"try\"><b>Try this:</b> for one day, count the trades. Just count them.</p><div class=\"pace\"><p>Now picture tomorrow night. You lie down on whichever side you feel like, and you don’t think about it at all. When was the last time that happened?</p></div></div></section>",
    "<section class=\"q\" data-q=\"2\"><span class=\"n\" aria-hidden=\"true\">2</span><h2>Why does it hurt more at night, when you’re doing nothing?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>You’d think rest would help. So why does 2 a.m. feel worse than 2 p.m.?</p><p>With a sore shoulder, lying on it squeezes the irritated tendon. With a sore hip, your body weight presses on the tender spot for hours.</p><p class=\"try\"><b>Tonight:</b> sleep on the other side. For a shoulder, hug a pillow to your chest. For a hip, put one between your knees.</p><p>It may buy you a better night. But notice what the pillow can’t tell you: which part is irritated, and why.</p></div></section>",
    "<section class=\"q\" data-q=\"3\"><span class=\"n\" aria-hidden=\"true\">3</span><h2>Is it really your hip? Is it really your shoulder?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>Here’s something that surprises people.</p><ul class=\"rows\"><li>Trouble inside the hip joint is often felt in <b>the groin</b>.</li><li>Pain on <b>the outside of the hip</b> can be a tendon or a bursa instead.</li><li>And rotator cuff pain usually shows up on <b>the outer upper arm</b>, not on top of the shoulder.</li></ul><p>An irritated tendon, bursitis, a frozen shoulder and early arthritis can all feel like “my shoulder hurts.” They’re different problems, and they call for different plans.</p><div class=\"pace\"><p>Imagine walking into your next appointment able to point to the spot, say when it hurts, and ask, “Which one of these is it?” That’s a very different conversation.</p></div><p class=\"warn\"><b>Don’t wait on these:</b> sudden weakness after a fall, a joint you can’t move, or a hot, swollen joint with a fever. Get medical care right away.</p></div></section>",
    "<section class=\"q\" data-q=\"4\"><span class=\"n\" aria-hidden=\"true\">4</span><h2>If the last shot wore off, what was it supposed to do?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>A cortisone shot has a job. It calms inflammation, and it can bring real relief for a while.</p><p>It isn’t designed to repair the joint. So when it wears off, you can end up back where you started, wondering what went wrong. Maybe nothing did. Maybe it did its job, and its job was short.</p><p class=\"try\"><b>Before the next one, ask two things:</b> “What is this meant to do?” and “What’s the plan when it wears off?”</p><div class=\"pace\"><p>Picture having that second answer before you roll up your sleeve.</p></div></div></section>",
    "<section class=\"q\" data-q=\"5\"><span class=\"n\" aria-hidden=\"true\">5</span><h2>What’s on the list between “live with it” and surgery?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>More than most people are told.</p><ul class=\"rows\"><li><b>Exercise and physical therapy.</b> For many rotator cuff problems, two to three months of steady strengthening helps. It belongs in almost any plan.</li><li><b>Medicine and cortisone.</b> Useful for calming things down. Usually short-term.</li><li><b>Regenerative therapy.</b> Injections meant to support your body’s own repair process. More on this next.</li><li><b>Surgery.</b> Sometimes it’s the right call, especially when the damage is severe.</li></ul><p>None of these is right for everyone. The trouble starts when you only hear about the first one and the last one.</p><div class=\"pace\"><p>Imagine seeing the whole list, with someone who has looked at your joint, before you choose.</p></div></div></section>",
    "<section class=\"q\" data-q=\"6\"><span class=\"n\" aria-hidden=\"true\">6</span><h2>What is regenerative therapy, in plain English?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>The best-known kind is called PRP, short for platelet-rich plasma.</p><ol class=\"steps\"><li><span aria-hidden=\"true\">1</span><p>A small amount of your own blood is drawn.</p></li><li><span aria-hidden=\"true\">2</span><p>It’s spun to concentrate the platelets, the part that carries your body’s repair signals.</p></li><li><span aria-hidden=\"true\">3</span><p>Then it’s placed at the sore spot, with ultrasound showing where the needle is going.</p></li></ol><p>There are other types, including exosomes and stem cells. Neither is FDA-approved for joint conditions, and any clinic that offers them should tell you so up front.</p><p><b>Does it work?</b> Here’s the honest answer. Some studies on shoulders are encouraging. Others found it did no better than a placebo. A lot depends on what’s wrong, how far along it is, and who’s a good fit.</p><p>Which brings up the question that matters most.</p></div></section>",
    "<section class=\"q\" data-q=\"7\"><span class=\"n\" aria-hidden=\"true\">7</span><h2>How would you know if you’re a good fit?</h2><div class=\"flow\" style=\"margin-top:18px\"><p>Not from a web page. Not even this one.</p><p>Someone has to hear your story, examine the joint and look at your imaging. A large tear or a badly worn joint may need a surgeon’s opinion. An honest provider will say so.</p><p>If you are a fit, expect a gradual change over months, not overnight. At the Joint Regeneration Center of Utah in Murray, programs run three months, and the clinic tells patients to look for progress over three to six.</p><div class=\"pace\"><p>So picture yourself six months from now. It’s an ordinary Tuesday. You reach up and grab the cereal. You take the stairs without planning it. You wake up and realize you slept straight through, on <em>that</em> side.</p></div><p>Nobody can promise you that Tuesday. But you can find out whether it’s worth exploring.</p></div></section>",
    "</div>",
    "<section class=\"stories\"><div class=\"wide\"><h2>Three People Who Asked the Same Thing</h2><p class=\"sub\">Different joints, same question: is there something worth trying before surgery?</p><div class=\"vids\">{{VIDEOS}}</div><p class=\"note\">Individual results may vary.</p></div></section>",
    "<section class=\"ask\"><div class=\"wide two\"><div class=\"flow\"><p class=\"place\">Regenerative Therapy in Murray, UT</p><h2>You’ve Asked the Right Questions. Now Get Answers About Your Joint.</h2>",
    "<p>You know more about your hip or shoulder than you did a few minutes ago. What’s missing is someone looking at yours.</p>",
    "<div class=\"dev\"><img data-lazy=\"{{BASE}}img/devon-portrait.webp\" width=\"480\" height=\"480\" decoding=\"async\" alt=\"Devon Duplain, PA-C\"><div><b>Devon Duplain, PA-C</b><span><em aria-hidden=\"true\">★★★★★</em> Clinic rated 4.9 from 106 Google reviews</span></div></div>",
    "<p>That’s what the free consultation is for. You’ll meet with Devon Duplain, PA-C, who often spends 40 to 45 minutes on a first visit. He’ll listen first. Then you’ll talk through:</p>",
    "<ul class=\"checks\">{{CHECKS}}</ul><p>Meet on Zoom or in person at the Murray clinic. Programs run three months, and flexible payment plans are available.</p><p>If it isn’t right for you, that’s worth knowing too.</p>",
    "</div>",
    "<div class=\"card\" id=\"jr-survey\"><h3>See if regenerative therapy is worth exploring for your hip or shoulder.</h3><p>Answer a few quick questions below to request your free consultation. The team will reach out within one business day.</p><div class=\"survey\"></div><p class=\"end\">Free consultation. No obligation.</p></div>",
    "</div></section></main>",
    "<footer class=\"foot\"><div class=\"wide\"><img class=\"logo\" data-lazy=\"{{BASE}}img/logo-clear.webp\" width=\"759\" height=\"100\" decoding=\"async\" alt=\"Joint Regeneration Center of Utah\"><p>Joint Regeneration Center of Utah, 6699 S 1300 E, Suite 150, Murray, UT 84121</p><p>The treatments offered at this clinic are not approved by the FDA to treat, cure, or prevent any disease or medical condition. Individual results may vary. Consult with our provider to determine if regenerative therapy is appropriate for your condition.</p><p>Stem cell notice required by Utah Law (§ 58-1-512): This health care practitioner performs one or more stem cell therapies that have not yet been approved by the United States Food and Drug Administration. You are encouraged to consult with your primary care provider before undergoing a stem cell therapy. <a href=\"https://regenerationutah.com/stem-cell-disclosure\">Full Stem Cell Disclosure</a></p></div></footer>",
    "<div class=\"go\"><a href=\"#jr-survey\">SEE IF REGENERATIVE THERAPY IS RIGHT FOR YOU IN MURRAY,&nbsp;UT</a></div>"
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

  // Images load only when they are about to scroll into view. Browsers' own lazy loading starts too early.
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
      "width": "100%", "max-width": "none", "min-width": "0", "background": "#ffffff"
    };
    for (var el = host; el && el !== document.documentElement; el = el.parentElement) {
      for (var k in full) el.style.setProperty(k, full[k], "important");
      if (el !== document.body && el.parentElement && /flex/.test(getComputedStyle(el.parentElement).display)) {
        el.style.setProperty("flex", "1 1 100%", "important");
      }
    }
    document.documentElement.style.setProperty("background", "#ffffff", "important");
  }

  // The GHL script hides the survey until its own setup finishes, which can take many seconds. Show it once it has loaded.
  function showSurvey(frame) {
    var loaded = false, tries = 0;
    frame.addEventListener("load", function () { loaded = true; });
    var timer = setInterval(function () {
      tries++;
      if (loaded || tries > 16) {
        if (frame.style.visibility === "hidden" || frame.style.position === "absolute") {
          frame.style.position = "relative";
          frame.style.left = "auto";
          frame.style.opacity = "1";
          frame.style.visibility = "visible";
          frame.style.pointerEvents = "auto";
          frame.style.display = "block";
        }
        if (!(parseFloat(frame.style.height) > 200)) frame.style.height = "430px";
      }
      if (tries > 80) clearInterval(timer);
    }, 250);
  }

  function loadSurvey(box, params) {
    var m = CONFIG.surveyUrl.match(/(https:\/\/[a-z0-9.-]+)\/widget\/survey\/([A-Za-z0-9]+)/i);
    if (!m) return;
    var pass = new URLSearchParams();
    pass.set("joint", (params.get("joint") || "hip-shoulder").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 40));
    pass.set("lp", "listicle");
    params.forEach(function (v, k) {
      if (/^(utm_[a-z_]+|fbclid|gclid|ttclid)$/.test(k)) pass.set(k, v);
    });
    var f = document.createElement("iframe");
    f.id = m[2];
    f.title = "survey";
    f.setAttribute("scrolling", "no");
    f.setAttribute("data-cookie-consent", "true");
    f.setAttribute("data-cookie-consent-provider", "auto");
    f.src = m[1] + "/widget/survey/" + m[2] + "?" + pass.toString();
    showSurvey(f);
    box.appendChild(f);
    var s = document.createElement("script");
    s.src = /leadconnectorhq/.test(m[1]) ? "https://link.msgsndr.com/js/form_embed.js" : m[1] + "/js/form_embed.js";
    document.body.appendChild(s);
  }

  function mount() {
    var host = document.getElementById("joint-regeneration-listicle");
    if (!host || host.getAttribute("data-ready")) return;
    host.setAttribute("data-ready", "1");
    var params = new URLSearchParams(location.search);

    var map = {
      BASE: BASE,
      H1: esc(readHeadline(params.get("headline")).replace(/[|\n]+/g, " ").replace(/ +/g, " ")).replace(/\*([^*]+)\*/g, "<u>$1</u>").replace(/\*/g, ""),
      CHECKS: CONFIG.checks.map(function (b) { return "<li>" + CHECK + "<span>" + esc(b) + "</span></li>"; }).join(""),
      VIDEOS: CONFIG.videos.map(function (v) {
        return "<div><div class=\"jr-frame\">" + player(v, v.name.replace(/\.$/, "")) + "</div><p><b>" + esc(v.name) + "</b> " + esc(v.text) + "</p></div>";
      }).join("")
    };

    var font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap";
    document.head.appendChild(font);
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var root = document.createElement("div");
    root.id = "jr-li";
    root.innerHTML = HTML.replace(/\{\{(\w+)\}\}/g, function (_, k) { return map[k]; });
    host.innerHTML = "";
    host.appendChild(root);
    Object.keys(CONFIG.photos).forEach(function (n) {
      var p = CONFIG.photos[n], h = root.querySelector('[data-q="' + n + '"] h2');
      if (h) h.insertAdjacentHTML("afterend", "<div class=\"photo\" style=\"margin-top:18px\"><img data-lazy=\"" + BASE + "img/" + esc(p.img) + (window.innerWidth < 700 ? "-m" : "") + ".webp\" width=\"1200\" height=\"750\" decoding=\"async\" alt=\"" + esc(p.alt) + "\"></div>");
    });
    fullBleed(host);
    lazyLoad(root);

    var $ = function (s) { return root.querySelector(s); };
    var card = $(".card"), survey = $(".survey"), bar = $(".bar"), go = $(".go");
    var qs = [].slice.call(root.querySelectorAll(".q")), loaded = false;

    root.addEventListener("click", function (e) {
      var t = e.target.closest(".jr-play");
      if (t) return play(t);
      t = e.target.closest(".taps button");
      if (t) {
        t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") === "true" ? "false" : "true");
        $(".tally").textContent = CONFIG.tally[root.querySelectorAll(".taps [aria-pressed=true]").length];
        return;
      }
      if (e.target.closest(".go a")) {
        e.preventDefault();
        card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
      }
    });

    // Reading progress on top; the button appears only once question 7 is reached and hides at the survey.
    function update() {
      var h = window.innerHeight, now = 0;
      qs.forEach(function (el, i) { if (el.getBoundingClientRect().top < h * 0.6) now = i + 1; });
      var inList = now > 0 && qs[6].getBoundingClientRect().bottom > 60;
      bar.classList.toggle("on", inList && qs[0].getBoundingClientRect().top < 40);
      bar.querySelector("p").textContent = "Question " + Math.max(now, 1) + " of 7";
      bar.querySelector("div").style.width = (now / 7 * 100) + "%";
      var c = card.getBoundingClientRect();
      go.classList.toggle("on", now === 7 && c.top > h * 0.75);
      if (!loaded && c.top < h + 1200) { loaded = true; loadSurvey(survey, params); }
    }
    var wait = false;
    function queue() {
      if (wait) return;
      wait = true;
      requestAnimationFrame(function () { wait = false; update(); });
    }
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    update();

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
