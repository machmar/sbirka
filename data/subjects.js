/* The subjects listed on the start page. Each one needs data/<id>/ and <id>/index.html.
   color: the subject's accent (issue #10 palette); dark mode lightens it in core/app.css.
   folder (optional): the start page groups these under a collapsible folder below the others. */
window.SUBJECTS = [
  { id: "nai", name: "NAI", color: "#0000d3", desc: "Metody návrhu analogových IO · 61 příkladů + K1–K11" },
  { id: "kve", name: "KVE", color: "#dd0907", desc: "Kvantová a laserová elektronika · 29 příkladů" },
  { id: "vaf", name: "VAF", color: "#4700a5", desc: "Vakuová technika · okruhy VAF_1–10 · 59 otázek" },
  { id: "tpc", name: "TPC", color: "#562c05", desc: "Testování čipů · 86 příkladů · 58 kartiček · vizualizér Test_Conti" },
  { id: "mte", name: "MTE", color: "#90713a", desc: "Moderní technologie el. obvodů a systémů · 17 témat, 139 otázek, 74 kartiček, výpočty" },
  { id: "vetuni-mi", name: "MI", color: "#006412", folder: "Ostatní fakulty", desc: "Veterinární bakteriologie · 46 otázek ke cvičením 2–12 · 203 kartiček" },
  { id: "vetuni-bch", name: "BCH", color: "#c25400", folder: "Ostatní fakulty", desc: "Veterinární biochemie · obecná, orgánová a veterinární část · 132 otázek · 277 kartiček" },
  { id: "bba101", name: "BBA101", color: "#f20884", folder: "Ostatní fakulty", desc: "Fyzika 1 (FAST) · 17 příkladů" }
];
