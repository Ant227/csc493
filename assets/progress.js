/* CSC493 study site · progress for Ant's four steps, kept in this browser only (localStorage).
   One record per week: { watch1: bool, quiz1: number|null, watch2: bool, quiz2: number|null } */
(function () {
  const KEY = (w) => "csc493:week" + w;
  const EMPTY = { watch1: false, quiz1: null, watch2: false, quiz2: null };
  function get(w) {
    try { return Object.assign({}, EMPTY, JSON.parse(localStorage.getItem(KEY(w)) || "{}")); }
    catch (e) { return Object.assign({}, EMPTY); }
  }
  function set(w, patch) {
    const next = Object.assign(get(w), patch);
    try { localStorage.setItem(KEY(w), JSON.stringify(next)); } catch (e) { /* private mode: progress just isn't kept */ }
    return next;
  }
  /* steps done, in Ant's order: watch, quiz, watch again, quiz again */
  function steps(p) { return [!!p.watch1, p.quiz1 !== null, !!p.watch2, p.quiz2 !== null]; }
  function summary(p) {
    const s = steps(p), n = s.filter(Boolean).length;
    const best = [p.quiz1, p.quiz2].filter((x) => x !== null);
    const score = best.length ? " · quiz " + Math.max.apply(null, best) + "%" : "";
    if (n === 0) return "Not started";
    if (n === 4) return "All four steps done" + score;
    return n + " of 4 steps" + score;
  }
  window.CSC493 = { get, set, steps, summary };
})();
