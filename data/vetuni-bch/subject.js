/* BCH: Biochemie (VETUNI Brno), zkouškové otázky 2026/27.
   Kapitoly = části zkoušky podle seznamu otázek: 1 obecná (1–66), 2 orgánová (67–109), 3 veterinární (110–132).
   Číslo za tečkou je číslo otázky ze seznamu. Ke každé otázce: Pochopit (výklad s příběhem a schématy),
   Zkouška (kvíz a nakonec otázka s osnovou, co napsat na papír) a kartičky. Praktická část tu není.
   Podklady: studentská skripta zkontrolovaná vyučující, taháky z nich, doplněno z učebnic. */
window.SUBJECT = {
  title: "BCH · veterinární biochemie",
  brand: "BCH · biochemie",
  sub: "Veterinární biochemie · 132 otázek 2026/27 · 277 kartiček",
  chapters: [
    ["1", "I. Obecná biochemie (1–66)"],
    ["2", "II. Orgánová biochemie (67–109)"],
    ["3", "III. Veterinární biochemie (110–132)"]
  ],
  files: ["pomocnik.js", "o-sacharidy.js", "o-sacharidy-2.js", "o-energie.js", "o-lipidy.js", "o-lipoproteiny.js", "o-dusik.js", "o-enzymy.js", "o-prvky.js", "g-krev.js", "g-traveni.js", "g-tkane.js", "g-hormony.js", "v-prezvykavci.js", "v-druhy.js"]
};
/* Jako u MTE: otázky jsou kvíz s Pochopit, Procvičit by byl stejný test po jedné otázce, proto se skryje. */
document.head.insertAdjacentHTML("beforeend", '<style>.seg:has([data-mode="learn"]) [data-mode="practice"][aria-pressed="false"] { display: none; }</style>');
