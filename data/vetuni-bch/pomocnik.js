/* Biochemie: pomocník pro datové soubory.
   BQ(část, otázka) zapíše jednu zkouškovou otázku najednou do MPC (Zkouška), NAI_EX (Pochopit) a KARTY (Kartičky).
   KR.chain / KR.cycle kreslí jednoduchá schémata drah jako SVG do textu výkladu. */
(function () {
window.MPC = window.MPC || []; window.NAI_EX = window.NAI_EX || []; window.KARTY = window.KARTY || [];

/* o: { n, kind, t (název), task (zadání ze seznamu 2026/27), idea, learn: [[nadpis, html]…],
        quiz: [[otázka, [správně, špatně…], vysvětlení]…] (správná je vždy první, aplikace je zamíchá),
        exam: html osnovy odpovědi „na papír“, cards: [[líc, rub, oddíl Pochopit]…] } */
window.BQ = function (part, o) {
  var num = part + "." + o.n;
  window.MPC.push({
    id: "q" + o.n, num: num, kind: o.kind, src: o.src || "skripta + učebnice",
    title: o.t, task: o.task || o.t,
    steps: o.quiz.map(function (q) { return { q: q[0], opts: q[1], ans: 0, a: "<p>" + q[2] + "</p>" }; }).concat([
      { q: "Zkouška: „" + o.t + "“. Napiš odpověď na papír (nebo ji řekni nahlas), pak porovnej s osnovou.", a: o.exam }
    ])
  });
  window.NAI_EX.push({ id: num, idea: o.idea, steps: o.learn.map(function (l) { return { t: l[0], h: [], x: l[1] }; }) });
  (o.cards || []).forEach(function (c) { window.KARTY.push({ ch: num, s: c[2] || 0, f: c[0], b: c[1] }); });
};

var COL = ["#2457d6", "#0f8f7a", "#b86e00", "#a23b72", "#5b7a00", "#7a4cc2"];
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function fig(w, h, body, cap) {
  return '<figure style="margin:12px 0;text-align:center"><svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + esc(cap || "schéma") + '">' +
    '<defs><marker id="kr-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>' +
    '<g font-size="15">' + body + "</g></svg>" + (cap ? "<figcaption>" + esc(cap) + "</figcaption>" : "") + "</figure>";
}
function tw(s) { return String(s).length * 8 + 24; } /* shortcut: odhad šířky textu podle počtu znaků, stačí pro krátké popisky */
function box(cx, cy, t, c) {
  var w = tw(t), col = c == null ? "#8a8a8a" : COL[c];
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - 17) + '" width="' + w + '" height="34" rx="8" fill="' + col + '" fill-opacity=".14" stroke="' + col + '" stroke-width="1.5"/>' +
    '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" font-weight="700">' + esc(t) + "</text>";
}

window.KR = {
  /* Dráha shora dolů. steps: ["látka", "enzym nebo co se děje na šipce dál", barva 0–5] nebo jen "látka". */
  chain: function (steps, cap) {
    var cx = 220, y = 30, b = "", W = 660;
    steps.forEach(function (s, i) {
      s = [].concat(s);
      b += box(cx, y, s[0], s[2]);
      if (i < steps.length - 1) {
        b += '<line x1="' + cx + '" y1="' + (y + 18) + '" x2="' + cx + '" y2="' + (y + 52) + '" stroke="currentColor" stroke-width="1.6" marker-end="url(#kr-ah)"/>';
        if (s[1]) b += '<text x="' + (cx + 16) + '" y="' + (y + 41) + '" style="fill:var(--muted)" font-size="14">' + esc(s[1]) + "</text>";
        y += 70;
      }
    });
    return fig(W, y + 30, b, cap);
  },
  /* Cyklus po směru hodinových ručiček. nodes: ["látka", "co se děje na cestě k další"]; center: text doprostřed. */
  cycle: function (nodes, center, cap) {
    var W = 780, H = 520, cx = 390, cy = 260, R = 175, n = nodes.length, b = "", d = Math.min(.42, 1.2 / n + .1);
    nodes.forEach(function (s, i) {
      s = [].concat(s);
      var a = -Math.PI / 2 + 2 * Math.PI * i / n, a2 = a + 2 * Math.PI / n;
      var x1 = cx + R * Math.cos(a + d), y1 = cy + R * Math.sin(a + d), x2 = cx + R * Math.cos(a2 - d), y2 = cy + R * Math.sin(a2 - d);
      b += '<path d="M' + x1.toFixed(1) + "," + y1.toFixed(1) + " A" + R + "," + R + " 0 0 1 " + x2.toFixed(1) + "," + y2.toFixed(1) + '" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#kr-ah)"/>';
      if (s[1]) {
        var m = (a + a2) / 2, lx = cx + (R + 26) * Math.cos(m), ly = cy + (R + 26) * Math.sin(m) + 5;
        b += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + (Math.cos(m) > .25 ? "start" : Math.cos(m) < -.25 ? "end" : "middle") + '" style="fill:var(--muted)" font-size="13">' + esc(s[1]) + "</text>";
      }
    });
    nodes.forEach(function (s, i) {
      s = [].concat(s);
      var a = -Math.PI / 2 + 2 * Math.PI * i / n;
      b += box(cx + R * Math.cos(a), cy + R * Math.sin(a), s[0], s[2] != null ? s[2] : 1);
    });
    if (center) b += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="19" font-weight="700">' + esc(center) + "</text>";
    return fig(W, H, b, cap);
  }
};
})();
