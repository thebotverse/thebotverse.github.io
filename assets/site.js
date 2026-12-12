// BotVerse site: app bar tint, the phone button, and the "which bot" box on the home page. No tracking, nothing is sent.
(function () {
  var bar = document.querySelector(".bar");
  function tint() { bar.classList.toggle("on", window.scrollY > 8); }
  if (bar) { tint(); addEventListener("scroll", tint, { passive: true }); }

  var fab = document.querySelector(".fab"), marks = document.querySelectorAll(".hero .btn, .cta .btn");
  if (fab && marks.length && "IntersectionObserver" in window) {
    var seen = new Map();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen.set(e.target, e.isIntersecting); });
      var any = false; seen.forEach(function (v) { any = any || v; });
      fab.classList.toggle("on", !any);
    });
    marks.forEach(function (m) { io.observe(m); });
  }

  var box = document.getElementById("link"), out = document.getElementById("found");
  if (!box) return;
  var BOTS = [
    [/(^|\.)instagram\.com$/, "InstaGrabMediaBot", "web_find_ig", "Instagram"],
    [/(^|\.)tiktok\.com$/, "Tiktokdll_bot", "web_find_tt", "TikTok"],
    [/(^|\.)(x|twitter)\.com$/, "TwitterXMediaBot", "web_find_x", "X"],
    [/(^|\.)(facebook\.com|fb\.watch)$/, "FbDownloaderxBot", "web_find_fb", "Facebook"],
    [/(^|\.)(pinterest\.[a-z.]+|pin\.it)$/, "PinLootBot", "web_find_pin", "Pinterest"],
    [/(^|\.)(reddit\.com|redd\.it)$/, "RedditdownloadingBot", "web_find_rd", "Reddit"],
    [/(^|\.)(t\.me|telegram\.me)$/, "RestrictedsaverTGbot", "web_find_rs", "Telegram"]
  ];
  var first = out.textContent;
  function look() {
    var v = box.value.trim(), host = "";
    var m = v.match(/(?:https?:\/\/)?([a-z0-9-]+(?:\.[a-z0-9-]+)+)/i);
    if (m) host = m[1].toLowerCase();
    var hit = BOTS.find(function (b) { return b[0].test(host); });
    out.textContent = "";
    if (hit) {
      var a = document.createElement("a");
      a.className = "btn"; a.href = "https://t.me/" + hit[1] + "?start=" + hit[2]; a.textContent = "Open @" + hit[1];
      out.append(a, document.createTextNode("Tap Start, then paste your " + hit[3] + " link there."));
    } else out.textContent = v && (host || v.length > 8) ? "No bot for this site yet. See the list below for what works." : first;
  }
  box.addEventListener("input", look);
  look();
})();
