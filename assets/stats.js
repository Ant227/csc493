/* Anonymous visitor counts with GoatCounter (no cookies, no names, nothing personal).
   It counts only on the public site, never on Ant's Mac or in the claude.ai preview.
   Besides page views it counts two events: a video part starting, and a quiz or the practice exam finished. */
(function () {
  var CODE = "";   /* off: no GoatCounter site for CSC493 yet (CSC352 used "csc352") */                         /* the GoatCounter code Ant picked, e.g. "csc493" -> csc493.goatcounter.com */
  var PUBLIC_HOST = "ant227.github.io";
  var queue = [];
  window.csc493Count = function (path, title) { queue.push({ path: path, title: title, event: true }); flush(); };
  function flush() {
    if (!window.goatcounter || !window.goatcounter.count) return;
    while (queue.length) window.goatcounter.count(queue.shift());
  }
  if (!CODE || location.hostname !== PUBLIC_HOST) { window.csc493Count = function () {}; return; }
  var s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = "https://" + CODE + ".goatcounter.com/count";
  s.onload = function () { setTimeout(flush, 0); };
  document.head.appendChild(s);
})();
